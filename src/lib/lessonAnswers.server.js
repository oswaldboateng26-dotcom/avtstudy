/**
 * Moving lesson answers out of the public Topic record.
 *
 * A topic has to stay world-readable: the catalogue, the topic page and the
 * lesson itself all read it. So the answer material cannot live there any more.
 * These helpers take a topic as it is stored today, produce the answer rows that
 * belong in the admin-only LessonAnswer entity, and return the lesson content
 * with every answer removed — leaving the tasks, prompts and options untouched.
 *
 * Pure functions, so the migration can be tested without a database.
 */
import { splitPractise } from "@/lib/lessonPractise";

/** One answer row per lesson question or practise activity. */
export function answerRecordKey(topicId, lessonKey, kind, position) {
  return `${topicId}:${lessonKey}:${kind}:${position}`;
}

/**
 * Every answer held inside a topic, as LessonAnswer rows.
 *
 * A knowledge-check question contributes its correct option and its
 * explanation; a practise activity contributes its model answer. Anything
 * without an answer produces no row at all, which is what makes the migration
 * safe to re-run on an already-stripped topic: it simply finds nothing.
 */
export function buildAnswerRows(topic) {
  if (!topic || !topic.id) return [];
  const rows = [];

  for (const lesson of Array.isArray(topic.lessons) ? topic.lessons : []) {
    if (!lesson || !lesson.key) continue;

    (Array.isArray(lesson.check) ? lesson.check : []).forEach((item, position) => {
      const answer = typeof item?.answer === "string" ? item.answer : "";
      if (!answer) return;
      rows.push({
        record_key: answerRecordKey(topic.id, lesson.key, "check", position),
        topic_id: topic.id,
        lesson_key: lesson.key,
        kind: "check",
        position,
        answer,
        feedback: typeof item?.feedback === "string" ? item.feedback : "",
      });
    });

    splitPractise(lesson.practise).forEach((activity, position) => {
      if (!activity.answer) return;
      rows.push({
        record_key: answerRecordKey(topic.id, lesson.key, "practise", position),
        topic_id: topic.id,
        lesson_key: lesson.key,
        kind: "practise",
        position,
        answer: activity.answer,
        feedback: "",
      });
    });
  }

  return rows;
}

/**
 * The same practise text with each "**Model answer**" block removed.
 *
 * The activity headings and their task text are kept exactly as written, so the
 * activities still split into the same number in the same order and the index a
 * student reveals still points at the answer they asked for.
 */
export function stripPractiseAnswers(markdown) {
  const text = typeof markdown === "string" ? markdown : "";
  if (!text) return text;

  return text
    .split(/^(?=##\s+)/m)
    .map((group) => {
      const marker = group.match(/^\s*\*\*Model answers?\*\*\s*$/im);
      if (!marker) return group;
      return group.slice(0, marker.index).replace(/\s+$/, "") + "\n\n";
    })
    .join("")
    .trim();
}

/** A topic's lessons with every answer field removed. */
export function stripTopicLessons(lessons) {
  return (Array.isArray(lessons) ? lessons : []).map((lesson) => {
    if (!lesson || typeof lesson !== "object") return lesson;

    const next = { ...lesson };

    if (Array.isArray(lesson.check)) {
      next.check = lesson.check.map((item) => {
        if (!item || typeof item !== "object") return item;
        const { answer, feedback, ...rest } = item;
        return rest;
      });
    }

    if (typeof lesson.practise === "string") {
      next.practise = stripPractiseAnswers(lesson.practise);
    }

    return next;
  });
}

/**
 * True when stripping did not change the number of practise activities, so the
 * stored answer positions still line up with what the student sees.
 */
export function practiseShapePreserved(lesson) {
  const before = splitPractise(lesson?.practise);
  const after = splitPractise(stripPractiseAnswers(lesson?.practise));
  return before.length === after.length && before.every((activity, i) => activity.title === after[i].title);
}