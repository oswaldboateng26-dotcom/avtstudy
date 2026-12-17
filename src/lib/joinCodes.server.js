/**
 * Join codes: generation and keyed hashing.
 *
 * Server-only. The code itself is returned to the teacher once and never stored:
 * the database holds only an HMAC of it, keyed with a secret that lives in the
 * server environment. A copy of the table is therefore useless without that key.
 *
 * The secret is read lazily inside the function, so this module can be imported
 * by a server-function file without dragging the runtime import into the client
 * graph.
 */

// Crockford base32: 32 symbols, so a random byte maps without bias.
const CROCKFORD = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";

/** A cryptographically random code. 8 symbols of base32 is 40 bits. */
export function generateJoinCode(length = 8) {
  const bytes = new Uint8Array(length);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (byte) => CROCKFORD[byte % 32]).join("");
}

/** HMAC-SHA256 as hex. Exported so the hash can be tested without a runtime secret. */
export async function hmacHex(value, secret) {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(value));
  return Array.from(new Uint8Array(signature), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function joinCodeSecret() {
  const { secrets } = await import("base44:runtime");
  const secret = secrets.get("JOIN_CODE_SECRET");
  if (!secret) {
    throw new Error("JOIN_CODE_SECRET is not set, so joining codes cannot be created.");
  }
  return secret;
}

export async function hashJoinCode(code) {
  return hmacHex(code, await joinCodeSecret());
}