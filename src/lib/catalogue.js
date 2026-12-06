/**
 * One shared availability model for the public catalogue and the onboarding
 * picker, so a course can never look available in one place and unfinished in
 * another.
 *
 * - available: the specification is published and its revision content is written.
 * - in_development: the specification is recorded, but the content is still being written.
 * - coming_soon: the qualification is not yet open (for example the V Levels from 2027).
 * - closed: no longer open to new students.
 *
 * Only an available specification can be added to a student's account.
 */
export const AVAILABILITY = {
  available: { label: "Available", tone: "bg-emerald-50 text-emerald-800 ring-emerald-200", selectable: true },
  in_development: { label: "In development", tone: "bg-amber-50 text-amber-800 ring-amber-200", selectable: false },
  coming_soon: { label: "Coming soon", tone: "bg-vlevel/10 text-vlevel ring-vlevel/20", selectable: false },
  closed: { label: "Closed", tone: "bg-slate-100 text-slate-600 ring-slate-200", selectable: false },
};

export function specAvailability(spec) {
  if (!spec) return "coming_soon";
  if (spec.lifecycle === "closed") return "closed";
  if (spec.lifecycle === "coming_soon") return "coming_soon";
  return spec.verification_status === "published" ? "available" : "in_development";
}

export function isSpecSelectable(spec) {
  return AVAILABILITY[specAvailability(spec)].selectable;
}