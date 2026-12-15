/**
 * Turns whatever a server-function call produced into one `{ sent, reason }`
 * outcome.
 *
 * A non-2xx response may arrive either as a resolved value carrying the
 * structured body or as a rejection carrying it on the error, depending on how
 * the transport surfaces it. Both are read the same way, and when no body is
 * available at all the HTTP status alone is enough to pick the right message.
 * Nothing here reads or forwards an error message, so no internal detail can
 * reach a visitor.
 */
const STATUS_REASONS = {
  403: "challenge",
  429: "rate_limited",
  502: "email_failed",
  500: "server_error",
};

export function reasonFromStatus(status) {
  const code = Number(status);
  if (!code) return "network";
  return STATUS_REASONS[code] || "server_error";
}

function parseBody(value) {
  if (!value) return null;
  if (typeof value === "object" && typeof value.sent === "boolean") return value;
  if (typeof value === "string") {
    try {
      const parsed = JSON.parse(value);
      if (parsed && typeof parsed.sent === "boolean") return parsed;
    } catch {
      // Not JSON: the caller falls back to the status.
    }
  }
  return null;
}

/** The structured body, wherever the transport put it. */
export function readEnquiryBody(error) {
  if (!error) return null;
  return (
    parseBody(error.data) ||
    parseBody(error.body) ||
    parseBody(error.response?.data) ||
    parseBody(error.responseText) ||
    null
  );
}

/** A resolved call. Anything unrecognisable is reported as a server failure, never as sent. */
export function outcomeFromResult(result) {
  if (result && typeof result.sent === "boolean") return result;
  return { sent: false, reason: "server_error" };
}

/** A rejected call: prefer the structured body, otherwise classify by status. */
export function outcomeFromError(error) {
  const body = readEnquiryBody(error);
  if (body) return body;
  return { sent: false, reason: reasonFromStatus(error?.status ?? error?.response?.status) };
}