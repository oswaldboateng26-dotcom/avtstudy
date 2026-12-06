import { base44 } from "@/api/base44Client";
import { addDaysISO, todayISO } from "@/lib/study";

/**
 * Records a completed study activity: the session itself, the XP it earns and
 * the streak on the student's profile. Called only after real work — opening a
 * page does not log anything.
 */
export async function logStudy({ userId, profile, enrolment, topic, activity, minutes = 0, xp = 0 }) {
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
    xp,
    session_date: today,
  });

  if (enrolment?.id) {
    await base44.entities.Enrolment.update(enrolment.id, {
      last_topic_id: topic?.id || enrolment.last_topic_id || "",
      last_activity_date: today,
    });
  }

  let streak = profile?.streak_count || 0;

  if (profile?.id) {
    if (profile.last_study_date !== today) {
      streak = profile.last_study_date === addDaysISO(-1) ? streak + 1 : 1;
    }
    await base44.entities.StudentProfile.update(profile.id, {
      xp: (profile.xp || 0) + xp,
      streak_count: streak,
      last_study_date: today,
    });
  }

  return { xp, streak };
}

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