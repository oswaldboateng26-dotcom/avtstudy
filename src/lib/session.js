import { base44 } from "@/api/base44Client";
import { todayISO } from "@/lib/study";

/**
 * Records the time spent on an activity. The minutes are the time actually
 * measured on the page, never an estimate. A session on its own earns no XP and
 * does not move the streak — those come from the items completed inside it.
 */
export async function logStudy({ userId, profile, enrolment, topic, activity, minutes = 0 }) {
  if (!userId) return null;

  const today = todayISO();

  await base44.entities.StudySession.create({
    user_id: userId,
    enrolment_id: enrolment?.id || "",
    specification_id: enrolment?.specification_id || "",
    topic_id: topic?.id || "",
    subject_name: enrolment?.subject_name || "",
    activity,
    minutes,
    xp: 0,
    session_date: today,
  });

  if (enrolment?.id) {
    await base44.entities.Enrolment.update(enrolment.id, {
      last_topic_id: topic?.id || enrolment.last_topic_id || "",
      last_activity_date: today,
    });
  }

  return { minutes };
}

/*
 * XP and the streak are awarded by the server (src/lib/xp.server.js) from work
 * the server itself has marked. Nothing here writes them: the profile entity
 * refuses student writes to both fields, so a browser cannot set either.
 */

/** Creates or updates the single TopicProgress row for a student and topic. */
export async function upsertTopicProgress({ userId, enrolmentId, specificationId, topic, existing, patch }) {
  if (existing?.id) {
    return base44.entities.TopicProgress.update(existing.id, patch);
  }
  return base44.entities.TopicProgress.create({
    user_id: userId,
    enrolment_id: enrolmentId,
    specification_id: specificationId,
    topic_id: topic.id,
    topic_title: topic.title,
    ...patch,
  });
}