/**
 * Qualification search for the onboarding picker.
 *
 * A student may know their course by its full qualification name, its subject
 * name, its code, or the awarding organisation — and sometimes that is the only
 * thing they remember. The picker used to match the subject name (and route) on
 * its own, so "T Level Management and Administration" — the name the awarding
 * organisation actually uses — found nothing, because the subject is recorded as
 * "Management and Administration" and the "T Level" part lives in the tab.
 *
 * Matching is token based: every word in the query must appear somewhere in the
 * subject's searchable text. A longer official name therefore still finds the
 * shorter subject, while a word that matches nothing still excludes it.
 *
 * The searchable text is built only from specifications a student can actually
 * start, so an unpublished or unavailable specification can never make a subject
 * findable, nor be surfaced by searching its code.
 */

export const QUALIFICATION_LABELS = {
  a_level: "A Level",
  t_level: "T Level",
  v_level: "V Level",
  btec: "BTEC",
};

export function qualificationLabel(type) {
  return QUALIFICATION_LABELS[type] || "";
}

/** Lower-case, trim, and collapse runs of whitespace. */
export function normaliseQuery(value) {
  return String(value ?? "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

/** Everything about a subject that a student might type into the search box. */
export function subjectSearchText(subject, specs = []) {
  const parts = [subject?.name, subject?.route_area, qualificationLabel(subject?.qualification_type)];
  specs.forEach((spec) => {
    parts.push(spec?.title, spec?.subject_name, spec?.code, spec?.awarding_body);
  });
  return normaliseQuery(parts.filter(Boolean).join(" "));
}

/** Every word in the query must appear in the haystack. An empty query matches. */
export function matchesSearch(haystack, query) {
  const tokens = normaliseQuery(query).split(" ").filter(Boolean);
  if (!tokens.length) return true;
  const text = normaliseQuery(haystack);
  return tokens.every((token) => text.includes(token));
}

/**
 * The subjects the picker shows: the right qualification type, at least one
 * specification a student can start, and matching the query.
 */
export function filterSubjects({ subjects = [], specsBySubject = {}, qualificationType, search, isSelectable }) {
  const query = normaliseQuery(search);
  return subjects.filter((subject) => {
    if (subject.qualification_type !== qualificationType) return false;

    const eligible = (specsBySubject[subject.id] || []).filter((spec) => isSelectable(spec));
    // A subject with nothing a student can start is left out of the picker entirely.
    if (!eligible.length) return false;

    if (!query) return true;
    return matchesSearch(subjectSearchText(subject, eligible), query);
  });
}