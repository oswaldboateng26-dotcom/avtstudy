/**
 * Who may synchronise a specification's exam dates.
 *
 * An administrator may maintain any specification. A student may only refresh a
 * course they hold an active enrolment for — their own timetable, never someone
 * else's. Pure and free of server imports so the rule can be tested directly
 * rather than inferred from the handler.
 */
export function canSyncSpecification({ user, enrolments, specificationId }) {
  // No authenticated caller, no permission — checked before anything else so the
  // rule holds even if it is ever called without the requireUser middleware.
  if (!user?.id) return false;
  if (user.role === "admin") return true;
  if (!specificationId) return false;
  return (enrolments || []).some(
    (enrolment) =>
      enrolment?.specification_id === specificationId && enrolment?.status === "active",
  );
}