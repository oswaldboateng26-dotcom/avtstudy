import { base44 } from "@/api/base44Client";
import { asItems } from "@/lib/study";

/**
 * Saves a student's qualification selection without destroying the progress rows
 * attached to enrolments they are keeping: new selections are created, kept ones
 * are updated, removed ones are deleted.
 */
export async function saveEnrolments(userId, existing, selection) {
  const wanted = new Map(selection.map((s) => [s.spec.id, s]));
  const removed = existing.filter((e) => !wanted.has(e.specification_id));

  if (removed.length) {
    await base44.entities.Enrolment.deleteMany({ id: { $in: removed.map((e) => e.id) } });
  }

  const toCreate = [];
  const toUpdate = [];

  selection.forEach((s) => {
    const current = existing.find((e) => e.specification_id === s.spec.id);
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
    if (current) toUpdate.push({ id: current.id, ...payload });
    else toCreate.push(payload);
  });

  if (toCreate.length) await base44.entities.Enrolment.bulkCreate(toCreate);
  if (toUpdate.length) await base44.entities.Enrolment.bulkUpdate(toUpdate);

  const page = await base44.entities.Enrolment.filter({ user_id: userId }, { limit: 50 });
  return asItems(page);
}