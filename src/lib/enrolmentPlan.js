/**
 * Working out what changes when a student edits their qualifications.
 *
 * Removing a qualification archives the enrolment; it never deletes it. Every
 * topic, lesson, card review, study session and exam attempt that points at the
 * enrolment therefore stays attached, and comes back the moment the student
 * re-enrols — because re-enrolling reuses the same record rather than making a
 * second one.
 *
 * Pure, so the rules are tested without a database.
 */

/** An enrolment counts as a current course unless it has been archived. */
export function isActiveEnrolment(enrolment) {
  return enrolment?.status !== "archived";
}

/**
 * @param all      every enrolment the student already has, archived or not
 * @param selection what they want to study now
 * @param userId   the student, so a new row is always theirs
 */
export function planEnrolmentChanges(all, selection, userId) {
  const existing = Array.isArray(all) ? all : [];
  const wanted = new Map((selection || []).map((s) => [s.spec.id, s]));

  const toArchive = existing
    .filter((enrolment) => isActiveEnrolment(enrolment) && !wanted.has(enrolment.specification_id))
    .map((enrolment) => ({ id: enrolment.id, status: "archived" }));

  const toCreate = [];
  const toUpdate = [];

  (selection || []).forEach((s) => {
    // An enrolment already on this specification is reused: the active one if
    // there is one, otherwise the archived one, which restores the exact id any
    // existing history points at.
    const current =
      existing.find((e) => e.specification_id === s.spec.id && isActiveEnrolment(e)) ||
      existing.find((e) => e.specification_id === s.spec.id);

    const payload = {
      user_id: userId,
      specification_id: s.spec.id,
      subject_name: s.spec.subject_name,
      qualification_type: s.spec.qualification_type,
      awarding_body: s.spec.awarding_body,
      spec_code: s.spec.code || "",
      spec_title: s.spec.title || "",
      exam_year: s.examYear || "",
      occupational_specialism: s.specialism || "",
      status: "active",
    };
    // Only a new or changed choice counts as the student confirming it.
    if (s.specialism && s.specialism !== current?.occupational_specialism) {
      payload.specialism_confirmed_at = new Date().toISOString();
    }

    if (current) toUpdate.push({ id: current.id, ...payload });
    else toCreate.push(payload);
  });

  return { toArchive, toCreate, toUpdate };
}