import { base44 } from "@/api/base44Client";
import { addDaysISO, asItems, todayISO, xpForResult } from "@/lib/study";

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

/**
 * Awards XP for one completed item and moves the streak on. Called once per
 * question, card or knowledge check, so a day counts towards the streak only
 * when something was actually completed, and a missed day restarts it at 1.
 */
export const XP_PER_LEVEL = 250;
export const LEVEL_BONUS = 100;

export async function awardXp({ userId, correct, xp: explicit }) {
  const xp = explicit ?? xpForResult(correct);
  if (!userId || !xp) return null;

  const page = await base44.entities.StudentProfile.filter({ user_id: userId }, { limit: 1 });
  const profile = asItems(page)[0];
  if (!profile?.id) return null;

  const today = todayISO();
  let streak = profile.streak_count || 0;

  if (profile.last_study_date !== today) {
    streak = profile.last_study_date === addDaysISO(-1) ? streak + 1 : 1;
  }

  // Crossing a level pays a 100 XP bonus on top, so progress always feels like it lands.
  const before = profile.xp || 0;
  const levelsGained = Math.floor((before + xp) / XP_PER_LEVEL) - Math.floor(before / XP_PER_LEVEL);
  const bonus = levelsGained > 0 ? levelsGained * LEVEL_BONUS : 0;

  await base44.entities.StudentProfile.update(profile.id, {
    xp: before + xp + bonus,
    streak_count: streak,
    last_study_date: today,
  });

  return { xp: xp + bonus, streak, levelledUp: levelsGained > 0, bonus };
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