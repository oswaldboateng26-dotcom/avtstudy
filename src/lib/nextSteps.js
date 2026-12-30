import { ACTIVITY_HREF, buildPlan } from "@/lib/plan";
import { continueLesson, lessonCompletion } from "@/lib/lessons";

const ACTION = {
  learn: "Study this topic",
  flashcards: "Review flashcards",
  practice: "Practise questions",
};

function toStep({ enrolment, topic, activity, reason, rows, status }) {
  const { done, total } = lessonCompletion(topic, rows);
  const lessonsLeft = done < total;
  const kind = activity === "practice" && status === "learning" && lessonsLeft ? "learn" : activity;
  const lesson = kind === "learn" && lessonsLeft ? continueLesson(topic, rows) : null;

  return {
    key: `${topic.id}-${kind}`,
    enrolment,
    topic,
    reason,
    lesson,
    lessonNumber: done + 1,
    lessonTotal: total,
    action: lesson ? "Study the next lesson" : ACTION[kind],
    link: lesson
      ? { to: "/lesson/$topicId/$lessonKey", params: { topicId: topic.id, lessonKey: lesson.key } }
      : ACTIVITY_HREF[kind](enrolment.id, topic.id),
  };
}

/**
 * What a student should do next, best first: the unfinished topic they opened
 * last, then overdue reviews, weak topics and new material from the planner's
 * own ranking. Only open courses should be passed in.
 */
export function buildNextSteps({ enrolments, topics, progress, lessonRows }) {
  const rowsFor = (topic) => lessonRows.filter((r) => r.topic_id === topic.id);
  const steps = [];

  const recent = enrolments
    .filter((e) => e.last_topic_id)
    .sort((a, b) => (b.last_activity_date || "").localeCompare(a.last_activity_date || ""));

  for (const enrolment of recent) {
    const topic = topics.find((t) => t.id === enrolment.last_topic_id);
    const completion = lessonCompletion(topic, topic ? rowsFor(topic) : []);
    if (topic && completion.done < completion.total) {
      steps.push(toStep({ enrolment, topic, activity: "learn", reason: "Pick up where you left off", rows: rowsFor(topic) }));
      break;
    }
  }

  buildPlan({ enrolments, topics, progress, dailyMinutes: 60 }).forEach((item) => {
    if (steps.some((s) => s.topic.id === item.topic_id)) return;
    const topic = topics.find((t) => t.id === item.topic_id);
    steps.push(
      toStep({
        enrolment: enrolments.find((e) => e.id === item.enrolment_id),
        topic,
        activity: item.activity,
        reason: item.reason,
        rows: rowsFor(topic),
        status: progress.find((p) => p.topic_id === topic.id)?.status,
      }),
    );
  });

  return steps.slice(0, 4);
}