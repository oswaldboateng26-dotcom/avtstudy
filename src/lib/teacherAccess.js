/**
 * The rules behind a teacher account, kept as pure functions so they are tested
 * directly rather than inferred from a screen or a server handler.
 *
 * Two rules matter more than the rest:
 *
 * 1. Access fails closed. Only an explicit "active" status opens the teacher
 *    dashboard, so a missing, misspelled or future status value refuses rather
 *    than grants.
 * 2. A teacher is never an administrator. Teacher identity lives in its own
 *    record, never in the user's role field, so nothing here can promote anyone.
 */

export const TEACHER_STATUSES = ["pending", "active", "suspended"];

/** The only privilege test in the app: the platform's built-in admin role. */
export function isAdmin(user) {
  return user?.role === "admin";
}

/**
 * Whether a teacher profile may use the teacher dashboard.
 * Returns the reason too, so the screen can say why it refused.
 */
export function teacherAccess(profile) {
  if (!profile) return { allowed: false, reason: "no_profile" };
  if (profile.status === "active") return { allowed: true, reason: "active" };
  if (profile.status === "suspended") return { allowed: false, reason: "suspended" };
  return { allowed: false, reason: "pending" };
}

// The two refusal screens, each its own route so a teacher who cannot use the
// dashboard lands on a page that says why, rather than on the dashboard itself.
export const TEACHER_AWAITING_ROUTE = "/teacher-awaiting-approval";
export const TEACHER_SUSPENDED_ROUTE = "/teacher-suspended";

/**
 * Where a just-signed-in visitor belongs, decided from the account itself.
 *
 * Only an active teacher reaches the dashboard. A pending or suspended teacher
 * gets the route that shows their own state, and the status comes from the stored
 * profile — never from the browser — so the destination cannot be chosen.
 */
export function postLoginOutcome(user, profile) {
  const access = teacherAccess(profile);

  if (access.allowed) return { state: "active", destination: "/teacher" };

  if (profile) {
    return {
      state: access.reason,
      destination: access.reason === "suspended" ? TEACHER_SUSPENDED_ROUTE : TEACHER_AWAITING_ROUTE,
    };
  }

  return isAdmin(user)
    ? { state: "admin", destination: "/dashboard" }
    : { state: "student", destination: "/dashboard" };
}

/** Trims and lowercases what the administrator typed, once, in one place. */
export function normaliseProvisionInput(input) {
  return {
    email: String(input?.email ?? "").trim().toLowerCase(),
    display_name: String(input?.display_name ?? "").trim(),
    department: String(input?.department ?? "").trim(),
    institution_id: String(input?.institution_id ?? "").trim(),
  };
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Everything that would make a provisioning request invalid, as a list, so the
 * administrator sees the problems together and the handler can refuse before it
 * invites anybody. Nothing is written until this returns empty.
 */
export function provisionProblems({
  email,
  display_name,
  institution_id,
  institution,
  existingProfile,
  targetUser,
}) {
  const problems = [];

  if (!EMAIL.test(email)) problems.push("Enter a valid email address.");
  if (display_name.length < 1 || display_name.length > 120) {
    problems.push("Enter a display name of 1 to 120 characters.");
  }

  if (!institution_id) problems.push("Choose an institution.");
  else if (!institution) problems.push("That institution does not exist.");
  else if (institution.status === "archived") {
    problems.push("That institution is archived. Restore it before adding teachers.");
  }

  // One teacher account per person, and never on an administrator: an admin
  // already sees everything, and a teacher must never gain that reach.
  if (existingProfile) problems.push("This person already has a teacher account.");
  if (targetUser && targetUser.role === "admin") {
    problems.push("Administrator accounts cannot also be teacher accounts.");
  }

  return problems;
}

/**
 * The only two fields a teacher may change about themselves. Institution and
 * status are absent by design — they are the two values that would let a teacher
 * re-scope or re-enable their own account.
 */
export function settingsProblems({ display_name, department }) {
  const problems = [];
  if (display_name.length < 1 || display_name.length > 120) {
    problems.push("Enter a display name of 1 to 120 characters.");
  }
  if (department.length > 120) problems.push("Keep the department under 120 characters.");
  return problems;
}