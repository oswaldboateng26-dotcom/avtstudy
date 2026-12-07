/**
 * One shared availability model for the public catalogue, the onboarding picker
 * and the lesson gate, so a course can never look available in one place and
 * unfinished in another.
 *
 * - available: the specification is published and its revision content is written.
 * - in_development: the specification is recorded, but the content is still being written.
 * - coming_soon: the qualification is not yet open.
 * - closed: no longer open to new students.
 *
 * During the controlled beta exactly one course is open: T Level Management and
 * Administration (City & Guilds 8715). Every other course is gated here — this is
 * the single availability switch, so nothing can be enrolled in or opened while
 * its records, lessons and student progress stay untouched.
 */
const OPEN_CODES = new Set(["8715", "610/0007/9"]);
const OPEN_NAMES = /management and administration|accounting/i;

export function isBetaCourse(spec) {
  if (!spec || spec.qualification_type !== "t_level") return false;
  return OPEN_CODES.has(spec.code) || OPEN_NAMES.test(spec.subject_name || spec.title || "");
}

export const AVAILABILITY = {
  available: { label: "Available", tone: "bg-emerald-50 text-emerald-800 ring-emerald-200", selectable: true },
  in_development: { label: "In development", tone: "bg-amber-50 text-amber-800 ring-amber-200", selectable: false },
  coming_soon: { label: "Coming soon", tone: "bg-slate-100 text-slate-600 ring-slate-200", selectable: false },
  closed: { label: "Closed", tone: "bg-slate-100 text-slate-600 ring-slate-200", selectable: false },
};

export function specAvailability(spec) {
  if (!spec) return "coming_soon";
  if (spec.lifecycle === "closed") return "closed";
  if (!isBetaCourse(spec)) return "coming_soon";
  return spec.verification_status === "published" ? "available" : "in_development";
}

export function isSpecSelectable(spec) {
  return AVAILABILITY[specAvailability(spec)].selectable;
}