import { addDaysISO, todayISO } from "@/lib/study";

/**
 * Builds a short, focused revision plan from what the student actually has:
 * overdue reviews first, then weak topics, then topics that have gone stale,
 * then new material. Total time is capped by the student's daily availability.
 */
export function buildPlan({ enrolments, topics, progress, dailyMinutes = 30 }) {
  const today = todayISO();
  const progressByTopic = {};
  progress.forEach((p) => {
    progressByTopic[p.topic_id] = p;
  });

  const candidates = [];

  enrolments.forEach((enrolment) => {
    const subjectTopics = topics
      .filter((t) => t.specification_id === enrolment.specification_id)
      .sort((a, b) => (a.sort_order || 0) - (b.sort_order || 0));
    if (!subjectTopics.length) return;

    subjectTopics.forEach((topic) => {
      const p = progressByTopic[topic.id];
      if (p && p.review_due && p.review_due <= today) {
        candidates.push({ topic, enrolment, activity: "flashcards", priority: 1, reason: "Due for spaced review" });
      } else if (p && p.status === "needs_practice") {
        candidates.push({ topic, enrolment, activity: "practice", priority: 2, reason: "Marked as needs practice" });
      } else if (p && p.last_studied && p.last_studied.slice(0, 10) < addDaysISO(-5)) {
        candidates.push({ topic, enrolment, activity: "learn", priority: 3, reason: "Not studied recently" });
      } else if (!p || p.status === "not_started") {
        candidates.push({ topic, enrolment, activity: "learn", priority: 4, reason: "Not started yet" });
      } else if (p.status === "learning") {
        candidates.push({ topic, enrolment, activity: "practice", priority: 5, reason: "Continue where you left off" });
      }
    });
  });

  candidates.sort((a, b) => a.priority - b.priority);

  const picked = [];
  let remaining = Math.max(10, dailyMinutes);
  for (const c of candidates) {
    if (remaining <= 0 || picked.length >= 4) break;
    if (picked.some((p) => p.topic.id === c.topic.id)) continue;
    const minutes = Math.min(remaining, c.activity === "learn" ? 15 : 10);
    picked.push({ ...c, minutes });
    remaining -= minutes;
  }

  return picked.map((p) => ({
    user_id: "",
    plan_date: today,
    enrolment_id: p.enrolment.id,
    specification_id: p.enrolment.specification_id,
    topic_id: p.topic.id,
    subject_name: p.enrolment.subject_name,
    topic_title: p.topic.title,
    activity: p.activity,
    minutes: p.minutes,
    reason: p.reason,
    done: false,
  }));
}

export const ACTIVITY_HREF = {
  learn: (enrolmentId, topicId) => ({ to: "/topics/$topicId", params: { topicId } }),
  flashcards: (enrolmentId, topicId) => ({ to: "/flashcards", search: { enrolment: enrolmentId, topic: topicId } }),
  practice: (enrolmentId, topicId) => ({ to: "/practice", search: { enrolment: enrolmentId, topic: topicId } }),
  assistant: (enrolmentId, topicId) => ({ to: "/assistant", search: { enrolment: enrolmentId, topic: topicId } }),
};