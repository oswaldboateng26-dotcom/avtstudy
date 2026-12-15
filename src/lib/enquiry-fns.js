import { createServerFn } from "@tanstack/react-start";
import { setResponseStatus } from "@tanstack/react-start/server";
import { z } from "zod";
import { ENQUIRY_ACTION, ENQUIRY_LIMITS, isRateLimited } from "@/lib/enquiryLimits";

const ENQUIRY_INBOX = "hello@avtstudy.co.uk";

const EnquiryInput = z.object({
  name: z.string().max(120).optional(),
  email: z.string().email().max(200),
  institution: z.string().max(160).optional(),
  role: z.string().max(40).optional(),
  topic: z.string().max(40).optional(),
  message: z.string().min(1).max(4000),
  // Honeypot: a real visitor never fills this in.
  website: z.string().max(200).optional(),
  // Turnstile token, sent only when the challenge is configured.
  turnstileToken: z.string().max(2048).optional(),
});

const escape = (value) =>
  String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/**
 * Turnstile keys, when the operator has set both. Read here rather than in a
 * module of its own so the secret never reaches the browser bundle: only the
 * public site key is ever returned.
 */
async function turnstileConfig() {
  try {
    const { secrets } = await import("base44:runtime");
    const secretKey = secrets.get("TURNSTILE_SECRET_KEY");
    const siteKey = secrets.get("TURNSTILE_SITE_KEY");
    // Optional: pin the hostnames a token may have been solved on. Left unset,
    // Cloudflare's own widget domain list still applies; set it to enforce here.
    const hostnames = String(secrets.get("TURNSTILE_HOSTNAMES") || "")
      .split(",")
      .map((hostname) => hostname.trim().toLowerCase())
      .filter(Boolean);
    // Both keys are required: without the site key the widget cannot render, and
    // enforcing with the secret alone would lock every visitor out of the form.
    return { enabled: Boolean(secretKey && siteKey), secretKey, siteKey: siteKey || "", hostnames };
  } catch {
    return { enabled: false, secretKey: undefined, siteKey: "", hostnames: [] };
  }
}

/**
 * Verifies a challenge token server-side, following Cloudflare's canonical
 * siteverify: a genuine token, minted for this app's enquiry action, and — when
 * the operator pins them — solved on an approved hostname. Inert, and therefore
 * permissive, until both keys are configured.
 */
async function verifyTurnstile(token) {
  const { enabled, secretKey, hostnames } = await turnstileConfig();
  if (!enabled) return true;
  if (typeof token !== "string" || token.length === 0 || token.length > 2048) return false;
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      signal: AbortSignal.timeout(10000),
      body: new URLSearchParams({ secret: secretKey, response: token }),
    });
    if (!res.ok) return false;
    const json = await res.json();
    if (json?.success !== true) return false;
    // The token must have been minted by our enquiry widget, not by another
    // surface that happens to share the site key.
    if (json.action !== ENQUIRY_ACTION) return false;
    // Defence in depth: a token solved on an unapproved hostname is refused.
    if (hostnames.length && !hostnames.includes(String(json.hostname || "").toLowerCase())) return false;
    return true;
  } catch {
    // Fail closed: an unverifiable challenge is not a passed one.
    return false;
  }
}

/** The public site key, so the form can render the widget once the operator sets it up. */
export const getEnquiryProtection = createServerFn({ method: "GET" }).handler(async () => {
  const { enabled, siteKey } = await turnstileConfig();
  return { enabled, siteKey };
});

/**
 * Sets the HTTP status the caller should see and still returns the structured
 * outcome, so the form can explain what happened without a server error ever
 * reaching the visitor.
 */
function failure(reason, status) {
  setResponseStatus(status);
  return { sent: false, reason };
}

/**
 * Emails a submitted enquiry to the team inbox. The recipient is fixed here, so
 * nothing a visitor sends can redirect the message anywhere else.
 */
export const notifyEnquiry = createServerFn({ method: "POST" })
  .validator(EnquiryInput)
  .handler(async ({ data, context }) => {
    // Deliberately a 200: a bot is not told that it was caught.
    if (data.website) return { sent: false, reason: "honeypot" };

    // A verifiable challenge, when one is configured. The outcome is returned
    // rather than thrown, so the form can tell the visitor what happened
    // without a server error ever reaching them.
    if (!(await verifyTurnstile(data.turnstileToken))) {
      return failure("challenge", 403);
    }

    // Throttling against the enquiries already stored: shared, persistent state,
    // so it holds across Workers isolates where an in-memory counter would not.
    const service = context.getBase44().asServiceRole;
    const since = new Date(Date.now() - ENQUIRY_LIMITS.windowMinutes * 60000).toISOString();
    const [fromSender, total] = await Promise.all([
      service.entities.Enquiry.count({ email: data.email, created_date: { $gte: since } }),
      service.entities.Enquiry.count({ created_date: { $gte: since } }),
    ]);
    if (isRateLimited({ fromSender, total })) {
      return failure("rate_limited", 429);
    }

    const rows = [
      ["Name", data.name || "—"],
      ["Email", data.email],
      ["Role", data.role || "—"],
      ["School or college", data.institution || "—"],
      ["Topic", data.topic || "general"],
    ];

    const text = [
      "New enquiry from the AVT Study website",
      "",
      ...rows.map(([label, value]) => `${label}: ${value}`),
      "",
      "Message:",
      data.message,
    ].join("\n");

    const html = `
      <div style="font-family:system-ui,-apple-system,Segoe UI,sans-serif;color:#211F18;line-height:1.55">
        <h2 style="margin:0 0 12px;font-size:17px">New enquiry from the website</h2>
        <table style="border-collapse:collapse;font-size:14px">
          ${rows
            .map(
              ([label, value]) =>
                `<tr><td style="padding:4px 16px 4px 0;color:#6b6557">${escape(label)}</td><td style="padding:4px 0;font-weight:600">${escape(value)}</td></tr>`,
            )
            .join("")}
        </table>
        <p style="margin:16px 0 6px;font-size:13px;color:#6b6557">Message</p>
        <p style="margin:0;white-space:pre-wrap;font-size:14px">${escape(data.message)}</p>
        <p style="margin:20px 0 0;font-size:12px;color:#6b6557">Reply directly to ${escape(data.email)}.</p>
      </div>`;

    try {
      await service.integrations.Core.SendEmail({
        to: ENQUIRY_INBOX,
        subject: `Website enquiry · ${data.topic || "general"} · ${data.name || data.email}`,
        text,
        html,
        category: "transactional",
      });
    } catch {
      // The enquiry is already stored, so this is reported as an unconfirmed
      // notification rather than a failure the visitor has to retype.
      return failure("email_failed", 502);
    }

    return { sent: true };
  });