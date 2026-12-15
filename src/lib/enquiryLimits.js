/**
 * Submission limits for the public enquiry forms.
 *
 * Counted against the enquiries already stored in the app, so the state is
 * shared and persistent across Workers isolates — an in-memory counter would
 * reset on every isolate and protect nothing. Both limits count the enquiry the
 * visitor has just saved, hence the ">".
 */
export const ENQUIRY_LIMITS = {
  /** Per sender address, within the window. */
  perEmail: 3,
  /** Across the whole app, within the window: the ceiling on inbox flood and email spend. */
  global: 20,
  windowMinutes: 60,
};

export function isRateLimited({ fromSender, total }) {
  return fromSender > ENQUIRY_LIMITS.perEmail || total > ENQUIRY_LIMITS.global;
}