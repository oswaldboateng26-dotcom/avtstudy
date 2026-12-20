import { createServerFn } from "@tanstack/react-start";
import { setResponseStatus } from "@tanstack/react-start/server";
import { z } from "zod";
import { ENQUIRY_ACTION, ENQUIRY_LIMITS } from "@/lib/enquiryLimits";
import { SUBMISSION_ID_PATTERN, runEnquirySubmission } from "@/lib/enquiryFlow";
// Server-only: the secret read lives in a `.server` module, and every use of it
// below sits inside a server function handler.
import { turnstileConfig, verifyTurnstile } from "@/lib/turnstile.server";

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
  // Names this enquiry across retries, so a second attempt reuses the record the
  // server already wrote rather than creating another one.
  submissionId: z.string().regex(SUBMISSION_ID_PATTERN),
});

const escape = (value) =>
  String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");



/** The public site key, so the form can render the widget once the operator sets it up. */
export const getEnquiryProtection = createServerFn({ method: "GET" }).handler(async () => {
  const { enabled, siteKey } = await turnstileConfig();
  return { enabled, siteKey };
});

/**
 * Sets the HTTP status the caller should see and still returns the structured
 * outcome. `stored` says whether the enquiry record itself was written, which is
 * what the site counts — it is never implied by the email.
 */
function failure(reason, status, stored) {
  setResponseStatus(status);
  return { sent: false, reason, stored: Boolean(stored) };
}

function buildEmail(data) {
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

  return { text, html };
}

/**
 * Records an enquiry and emails it to the team inbox.
 *
 * The record is written here, by the server, so the limits below count every
 * caller — including one that never loads the form. The recipient is fixed, so
 * nothing a visitor sends can redirect the message anywhere else.
 */
export const notifyEnquiry = createServerFn({ method: "POST" })
  .validator(EnquiryInput)
  .handler(async ({ data, context }) => {
    const service = context.getBase44().asServiceRole;
    const windowStart = () =>
      new Date(Date.now() - ENQUIRY_LIMITS.windowMinutes * 60000).toISOString();

    const outcome = await runEnquirySubmission({
      input: data,
      deps: {
        async findExisting(submissionId) {
          const page = await service.entities.Enquiry.filter(
            { submission_id: submissionId },
            { limit: 1 },
          );
          return (Array.isArray(page) ? page : page?.items || [])[0] || null;
        },
        countFromSender: (email) =>
          service.entities.Enquiry.count({ email, created_date: { $gte: windowStart() } }),
        countTotal: () =>
          service.entities.Enquiry.count({ created_date: { $gte: windowStart() } }),
        createRecord: (input) =>
          service.entities.Enquiry.create({
            name: input.name || "",
            email: input.email,
            role: input.role || "other",
            institution: input.institution || "",
            topic: input.topic || "general",
            message: input.message,
            status: "new",
            submission_id: input.submissionId,
          }),
        verifyToken: (token) => verifyTurnstile(token),
        async sendEmail(input) {
          const { text, html } = buildEmail(input);
          try {
            await service.integrations.Core.SendEmail({
              to: ENQUIRY_INBOX,
              subject: `Website enquiry · ${input.topic || "general"} · ${input.name || input.email}`,
              text,
              html,
              category: "transactional",
            });
            return true;
          } catch {
            // The enquiry is already stored, so this is reported as an
            // unconfirmed notification rather than a failure the visitor has to
            // retype.
            return false;
          }
        },
      },
    });

    if (outcome.sent) return { sent: true, stored: true };
    return failure(outcome.reason, outcome.status, outcome.stored);
  });