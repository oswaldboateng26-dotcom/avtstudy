/**
 * What a student reads when a code cannot be used.
 *
 * The server already answers with the reason that applies to the code they
 * typed — never with anything about the class or the school behind it — so a
 * refusal is passed through rather than reinterpreted here.
 */
export function joinErrorMessage(error) {
  const status = error?.status;
  const message = typeof error?.message === "string" ? error.message.trim() : "";

  if (status === 429) return "Too many attempts. Wait a few minutes and try again.";
  if (message && [400, 403, 410].includes(status)) return message;

  return "We could not check that code just now. Please try again.";
}