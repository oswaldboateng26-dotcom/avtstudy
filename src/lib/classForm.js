/**
 * The create-class form's rules, kept pure so they can be tested directly and so
 * the component stays a view.
 *
 * The limits mirror the `createClass` validator exactly, so a value that passes
 * here is never rejected by the server for its length.
 */

export const CLASS_NAME_MAX = 80;
export const SUBJECT_MAX = 120;
export const YEAR_GROUP_MAX = 40;

/** Field-keyed problems. An empty object means the form may be submitted. */
export function createClassProblems({ name, subject_name, year_group }) {
  const problems = {};

  const className = String(name ?? "").trim();
  if (!className) problems.name = "Enter a class name.";
  else if (className.length > CLASS_NAME_MAX) {
    problems.name = `Keep the name under ${CLASS_NAME_MAX} characters.`;
  }

  if (String(subject_name ?? "").trim().length > SUBJECT_MAX) {
    problems.subject_name = `Keep this under ${SUBJECT_MAX} characters.`;
  }

  if (String(year_group ?? "").trim().length > YEAR_GROUP_MAX) {
    problems.year_group = `Keep this under ${YEAR_GROUP_MAX} characters.`;
  }

  return problems;
}

/** Only the fields the server accepts, trimmed, with empty optional fields omitted. */
export function createClassPayload({ name, subject_name, year_group }) {
  const payload = { name: String(name ?? "").trim() };

  const subject = String(subject_name ?? "").trim();
  if (subject) payload.subject_name = subject;

  const year = String(year_group ?? "").trim();
  if (year) payload.year_group = year;

  return payload;
}

/**
 * A message a teacher can act on. Only the server's own user-facing 400 text and
 * the 403 account state are shown; anything else is replaced with a plain
 * sentence, so no internal detail reaches the screen.
 */
export function createClassErrorMessage(error) {
  const status = error?.status;
  const message = typeof error?.message === "string" ? error.message.trim() : "";

  if (status === 403) return "Your teacher account is not active, so classes cannot be created.";
  if (status === 400 && message) return message;

  return "We could not create the class just now. Please try again.";
}

/** Editing a class asks for the same three fields under the same limits. */
export const updateClassProblems = createClassProblems;

/** The edit payload keeps empty optional fields, so a teacher can clear them. */
export function updateClassPayload(classId, { name, subject_name, year_group }) {
  return {
    class_id: classId,
    name: String(name ?? "").trim(),
    subject_name: String(subject_name ?? "").trim(),
    year_group: String(year_group ?? "").trim(),
  };
}

/** A message for saving or archiving, with the same no-internals rule. */
export function updateClassErrorMessage(error) {
  const status = error?.status;
  const message = typeof error?.message === "string" ? error.message.trim() : "";

  if (status === 403) return "Your teacher account is not active, so this class cannot be changed.";
  if (status === 404) return "That class was not found.";
  if (status === 400 && message) return message;

  return "We could not save that change just now. Please try again.";
}