import { isRateLimited } from "@/lib/enquiryLimits";

/**
 * Identifier the form mints for one enquiry. It travels with every retry, so a
 * second attempt is recognised as the same enquiry rather than a new one.
 */
export const SUBMISSION_ID_PATTERN = /^[A-Za-z0-9_-]{8,64}$/;

export function isValidSubmissionId(value) {
  return typeof value === "string" && SUBMISSION_ID_PATTERN.test(value);
}

export function newSubmissionId() {
  const webCrypto = globalThis.crypto;
  if (webCrypto && typeof webCrypto.randomUUID === "function") return webCrypto.randomUUID();
  // randomUUID needs a secure context; this keeps the form working without one.
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
}

/**
 * One enquiry, from arrival to delivered email.
 *
 * The record is written here, by the server, before the challenge is checked.
 * That is what closes the bypass: a caller who never touches the form still
 * produces a record, so the database-backed limits count them too. A submission
 * that fails the challenge stays saved, which is exactly what the visitor is
 * told, and keeps the retry path meaningful.
 *
 * A retry carries the identifier of the enquiry it already created, so it
 * reuses that record instead of writing a second one.
 *
 * Every side effect is injected, so each rule can be tested without a database,
 * a network call or a Turnstile key.
 */
export async function runEnquirySubmission({ input, deps }) {
  // A real visitor never fills the honeypot in. Nothing is recorded or sent.
  if (input.website) return { sent: false, reason: "honeypot", status: 200, stored: false };

  const existing = await deps.findExisting(input.submissionId);

  if (!existing) {
    const [fromSender, total] = await Promise.all([
      deps.countFromSender(input.email),
      deps.countTotal(),
    ]);
    if (isRateLimited({ fromSender, total })) {
      return { sent: false, reason: "rate_limited", status: 429, stored: false };
    }
    await deps.createRecord(input);
  }

  // From here the enquiry is in the database, whatever happens to its email.
  // Fail closed: an unverifiable challenge is not a passed one.
  if (!(await deps.verifyToken(input.turnstileToken))) {
    return { sent: false, reason: "challenge", status: 403, stored: true };
  }

  if (!(await deps.sendEmail(input))) {
    return { sent: false, reason: "email_failed", status: 502, stored: true };
  }

  return { sent: true, status: 200, stored: true };
}