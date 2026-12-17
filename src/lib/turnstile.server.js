import { ENQUIRY_ACTION } from "@/lib/enquiryLimits";

/**
 * Cloudflare Turnstile, verified server-side.
 *
 * This lives in a `.server.js` module on purpose: it reads the secret key, and
 * that import must never reach the browser bundle. Any module that needs the
 * challenge imports it from here rather than from another server-function file,
 * which would drag this import into the client graph and fail the build.
 *
 * Which hostnames a token may be solved on is enforced by the widget's own
 * hostname list in Cloudflare, so there is no second list to keep in step here.
 */
export async function turnstileConfig() {
  try {
    const { secrets } = await import("base44:runtime");
    const secretKey = secrets.get("TURNSTILE_SECRET_KEY");
    const siteKey = secrets.get("TURNSTILE_SITE_KEY");
    // Both keys are required: without the site key the widget cannot render, and
    // enforcing with the secret alone would lock every visitor out of the form.
    return { enabled: Boolean(secretKey && siteKey), secretKey, siteKey: siteKey || "" };
  } catch {
    return { enabled: false, secretKey: undefined, siteKey: "" };
  }
}

/**
 * Verifies a challenge token server-side, following Cloudflare's canonical
 * siteverify: a genuine token, minted for this app's enquiry action. Inert, and
 * therefore permissive, until both keys are configured.
 */
export async function verifyTurnstile(token) {
  const { enabled, secretKey } = await turnstileConfig();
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
    return true;
  } catch {
    // Fail closed: an unverifiable challenge is not a passed one.
    return false;
  }
}