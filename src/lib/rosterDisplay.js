/**
 * Presentation rules for the class roster, kept pure so they can be tested.
 * Nothing here reads or formats anything a teacher may not see: no email, no date
 * of birth, no conversations, no session logs.
 */
import { readServerError } from "@/lib/serverError";

export const MEMBERSHIP_BADGES = {
  active: { label: "Active", className: "bg-emerald-50 text-emerald-900 ring-emerald-200" },
  left: { label: "Left", className: "bg-slate-100 text-slate-700 ring-slate-200" },
  removed: { label: "Removed", className: "bg-red-50 text-red-700 ring-red-200" },
};

export function membershipBadge(status) {
  return MEMBERSHIP_BADGES[status] || MEMBERSHIP_BADGES.active;
}

export function formatJoinedDate(iso) {
  const time = new Date(iso || 0).getTime();
  if (!Number.isFinite(time) || time <= 0) return "date not recorded";

  return new Date(time).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Europe/London",
  });
}

/** A missing class and someone else's class are the same answer: no access. */
export function isAccessDenied(error) {
  const { status } = readServerError(error);
  return status === 403 || status === 404;
}

export function rosterErrorMessage(error) {
  const { status, message } = readServerError(error);

  if (status === 403) return "Your teacher account is not active, so this roster is not available.";
  if (status === 404) return "That class was not found, or it belongs to another teacher.";
  if (status === 400 && message) return message;

  return "We could not reach the server. Please try again.";
}