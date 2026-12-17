/**
 * A refusal the caller should see, carrying the status the server intends.
 *
 * The status is written into the message as a trailing `[ts:404]` marker because
 * that is the only part of a thrown error that survives the server-function
 * boundary: the framework serialises a thrown error as `new Error(message)`, so a
 * custom `status` property is dropped and the HTTP status becomes 500 whatever
 * was thrown. The client reads the marker back with `readServerError`, which also
 * removes it, so nobody ever sees it.
 */
export function httpError(status, message) {
  return Object.assign(new Error(`${message} [ts:${status}]`), { status });
}