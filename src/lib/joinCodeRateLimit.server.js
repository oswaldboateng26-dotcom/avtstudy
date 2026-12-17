/**
 * A best-effort limiter for join-code redemption.
 *
 * A server function keeps no state between requests, and this phase deliberately
 * adds no fourth entity to hold a durable counter, so the limit lives in the
 * isolate's memory. That stops a script looping one worker, and it is backed by
 * the real defences: 40 bits of entropy per code, a short expiry and a use cap.
 *
 * A durable, shared counter is the one control still outstanding; it is recorded
 * as a known risk rather than pretended to be solved here.
 */
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT_PER_WINDOW = 12;

const attempts = new Map();

export function allowJoinAttempt(userId, now = Date.now()) {
  if (!userId) return false;

  const window = Math.floor(now / WINDOW_MS);
  const key = `${userId}:${window}`;

  // Drop windows that have rolled over, so the map cannot grow without bound.
  if (attempts.size > 5000) {
    for (const existing of attempts.keys()) {
      if (!existing.endsWith(`:${window}`)) attempts.delete(existing);
    }
  }

  const used = attempts.get(key) || 0;
  if (used >= LIMIT_PER_WINDOW) return false;

  attempts.set(key, used + 1);
  return true;
}