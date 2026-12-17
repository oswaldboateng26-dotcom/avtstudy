/**
 * Presentation rules for a join code, kept pure so they can be tested directly.
 * Nothing here touches storage: the plaintext code only ever lives in component
 * state, and only until the page is left.
 */

export const JOIN_CODE_STATES = {
  active: { label: "Active", className: "bg-emerald-50 text-emerald-900 ring-emerald-200" },
  expired: { label: "Expired", className: "bg-slate-100 text-slate-700 ring-slate-200" },
  exhausted: { label: "Used up", className: "bg-amber-50 text-amber-900 ring-amber-200" },
  revoked: { label: "Revoked", className: "bg-red-50 text-red-700 ring-red-200" },
};

export function joinCodeState(state) {
  return JOIN_CODE_STATES[state] || JOIN_CODE_STATES.active;
}

export function formatJoinCodeExpiry(iso) {
  const time = new Date(iso || 0).getTime();
  if (!Number.isFinite(time) || time <= 0) return "no date set";

  return new Date(time).toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Europe/London",
  });
}

export function joinCodeUsage(code) {
  const max = code?.max_uses || 0;
  const used = code?.uses || 0;
  return max ? `${used} of ${max} uses` : `${used} uses`;
}

/** The same no-internals rule as the rest of the teacher screens. */
export function joinCodeErrorMessage(error) {
  const status = error?.status;
  const message = typeof error?.message === "string" ? error.message.trim() : "";

  if (status === 403) return "Your teacher account is not active, so join codes cannot be changed.";
  if (status === 404) return "That class or code was not found.";
  if (status === 400 && message) return message;

  return "We could not do that just now. Please try again.";
}