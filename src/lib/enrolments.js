import { base44 } from "@/api/base44Client";
import { asItems } from "@/lib/study";
import { planEnrolmentChanges } from "@/lib/enrolmentPlan";

/**
 * Saves a student's qualification selection.
 *
 * Removing a qualification archives the enrolment instead of deleting it, so the
 * learning history attached to it — topics, lessons, card scheduling, study
 * sessions, plan items and exam attempts — is kept rather than orphaned. Nothing
 * in this flow deletes a record.
 *
 * The student's enrolments are read here rather than trusted from the caller, so
 * a stale screen cannot create a second enrolment for the same specification.
 */
export async function saveEnrolments(userId, selection) {
  const page = await base44.entities.Enrolment.filter({ user_id: userId }, { limit: 50 });
  const all = asItems(page);
  const { toArchive, toCreate, toUpdate } = planEnrolmentChanges(all, selection, userId);

  const changes = [...toArchive, ...toUpdate];
  if (changes.length) await base44.entities.Enrolment.bulkUpdate(changes);
  if (toCreate.length) await base44.entities.Enrolment.bulkCreate(toCreate);

  const after = await base44.entities.Enrolment.filter({ user_id: userId }, { limit: 50 });
  return asItems(after);
}