import { addDaysISO, todayISO } from "@/lib/study";

/**
 * Ranks what the student should work on next: overdue reviews first, then weak
 * topics, then stale topics, then new material, then continuing.
 */
function rankCandidates({ enrolments, topics, progress }) {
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
  return candidates;
}

function toPlanItem(candidate, minutes, planDate) {
  const { topic, enrolment } = candidate;
  return {
    user_id: "",
    plan_date: planDate,
    enrolment_id: enrolment.id,
    specification_id: enrolment.specification_id,
    topic_id: topic.id,
    subject_name: enrolment.subject_name,
    topic_title: topic.title,
    activity: candidate.activity,
    minutes,
    reason: candidate.reason,
    done: false,
  };
}

/**
 * A short, focused plan for today, capped by the student's daily availability.
 */
export function buildPlan({ enrolments, topics, progress, dailyMinutes = 30 }) {
  const today = todayISO();
  const candidates = rankCandidates({ enrolments, topics, progress });

  const picked = [];
  let remaining = Math.max(10, dailyMinutes);
  for (const c of candidates) {
    if (remaining <= 0 || picked.length >= 4) break;
    if (picked.some((p) => p.topic.id === c.topic.id)) continue;
    const minutes = Math.min(remaining, c.activity === "learn" ? 15 : 10);
    picked.push(toPlanItem(c, minutes, today));
    remaining -= minutes;
  }

  return picked;
}

/**
 * Suggested blocks spread across Monday to Saturday of the given week, so the
 * planner opens with a week that already has shape. They are only suggestions:
 * the student adds the ones they want, then edits or deletes them like any block.
 */
export function buildWeekPlan({ enrolments, topics, progress, dailyMinutes = 30, weekStart }) {
  const candidates = rankCandidates({ enrolments, topics, progress });
  if (!weekStart) return [];

  const days = [];
  const start = new Date(weekStart + "T00:00:00");
  for (let i = 0; i < 6; i += 1) {
    const d = new Date(start);
    d.setDate(d.getDate() + i);
    days.push(d.toISOString().slice(0, 10));
  }

  const perDay = dailyMinutes >= 45 ? 2 : 1;
  const minutes = dailyMinutes >= 45 ? 20 : 15;

  const out = [];
  let dayIndex = 0;
  let inDay = 0;

  for (const c of candidates) {
    if (out.length >= 12) break;
    if (out.some((o) => o.topic_id === c.topic.id && o.activity === c.activity)) continue;
    out.push(toPlanItem(c, c.activity === "learn" ? minutes : Math.min(minutes, 10), days[dayIndex]));
    inDay += 1;
    if (inDay >= perDay) {
      inDay = 0;
      dayIndex = (dayIndex + 1) % days.length;
    }
  }

  return out;
}

export const ACTIVITY_HREF = {
  learn: (enrolmentId, topicId) => ({ to: "/topics/$topicId", params: { topicId } }),
  flashcards: (enrolmentId, topicId) => ({ to: "/flashcards", search: { enrolment: enrolmentId, topic: topicId } }),
  practice: (enrolmentId, topicId) => ({ to: "/practice", search: { enrolment: enrolmentId, topic: topicId } }),
  assistant: (enrolmentId, topicId) => ({ to: "/assistant", search: { enrolment: enrolmentId, topic: topicId } }),
};