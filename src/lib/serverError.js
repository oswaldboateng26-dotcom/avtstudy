/**
 * The shape a failed server function actually has on the client.
 *
 * A thrown error is serialised by the framework as `new Error(message)`: the
 * message survives, a custom property such as `status` does not, and the HTTP
 * status is replaced with 500. `httpError` therefore carries the status inside
 * the message, and this module reads it back.
 *
 * A 500 or a genuine network failure has no marker, so it keeps status 0 — the
 * only case that may be reported as a server problem.
 */
const MARKER = /\[ts:(\d{3})\]$/;

export function readServerError(error) {
  const raw = typeof error?.message === "string" ? error.message.trim() : "";
  const marked = MARKER.exec(raw);
  if (marked) return { status: Number(marked[1]), message: raw.slice(0, marked.index).trim() };
  return { status: typeof error?.status === "number" ? error.status : 0, message: raw };
}