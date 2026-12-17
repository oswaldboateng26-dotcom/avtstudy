/**
 * What a student is allowed to receive from a topic, and how a lesson check is
 * marked.
 *
 * Same rule as the question bank: a record is rebuilt by naming the fields that
 * may leave the server, so a field added to the entity later cannot leak by
 * default. Free of server imports so every rule here is tested directly.
 */
import { splitPractise } from "@/lib/lessonPractise";

/**
 * Topic fields delivered to a student. Everything here is teaching content the
 * catalogue already presents publicly; nothing here is an answer.
 */
export const PUBLIC_TOPIC_FIELDS = [
  "id",
  "title",
  "summary",
  "notes",
  "specification_id",
  "component_name",
  "spec_ref",
  "status",
  "estimated_minutes",
  "learning_objectives",
  "key_terms",
  "misconceptions",
  "exam_tips",
];

/** Lesson fields delivered before the student has answered anything. */
export const PUBLIC_LESSON_FIELDS = [
  "key",
  "title",
  "objective",
  "minutes",
  "understand",
  "example",
  "recap",
];

/**
 * The answer material inside a lesson. It no longer lives on the topic record —
 * it is held in the admin-only LessonAnswer entity — but the whitelist below
 * strips it anyway, so a topic that has not been migrated yet still cannot leak
 * through this path.
 */
export const HIDDEN_LESSON_FIELDS = ["check[].answer", "check[].feedback", "practise model answers"];

/**
 * A lesson with every answer removed.
 *
 * `answerKeys` is the set of practise positions that have a stored model answer,
 * e.g. {"practise:0", "practise:2"}. Only the existence is delivered — never the
 * answer — so the button can say "Reveal model answer" or "marked by discussion"
 * without the text leaving the server.
 */
export function toPublicLesson(lesson, answerKeys) {
  if (!lesson || typeof lesson !== "object") return null;

  const out = {};
  for (const field of PUBLIC_LESSON_FIELDS) {
    const value = lesson[field];
    if (value === undefined) continue;
    out[field] = Array.isArray(value) ? [...value] : value;
  }

  out.practise = splitPractise(lesson.practise).map((activity, position) => ({
    title: activity.title,
    task: activity.task,
    hasAnswer: answerKeys
      ? answerKeys.has(`practise:${position}`)
      : Boolean(activity.answer),
  }));

  out.check = (Array.isArray(lesson.check) ? lesson.check : []).map((item) => ({
    prompt: typeof item?.prompt === "string" ? item.prompt : "",
    options: Array.isArray(item?.options) ? [...item.options] : [],
  }));

  return out;
}

export function toPublicLessons(lessons, answersByLesson) {
  return (lessons || []).map((lesson) =>
    toPublicLesson(lesson, answersByLesson ? answersByLesson[lesson?.key] : undefined),
  ).filter(Boolean);
}

/** A whole topic with its lessons sanitised. */
export function toPublicTopic(record, answersByLesson) {
  if (!record || typeof record !== "object") return null;

  const out = {};
  for (const field of PUBLIC_TOPIC_FIELDS) {
    const value = record[field];
    if (value === undefined) continue;
    out[field] = Array.isArray(value) ? [...value] : value;
  }
  out.lessons = toPublicLessons(record.lessons, answersByLesson);
  return out;
}

/**
 * Marks one knowledge-check question against the stored answer.
 *
 * The index is validated against the lesson's own questions and the choice
 * against that question's own options, so nothing outside the record can be
 * compared. The correct option and its explanation arrive as `stored` from the
 * admin-only answer entity, and are returned only here, after the student has
 * committed to an answer.
 */
export function markCheckItem(lesson, questionIndex, choice, stored) {
  const items = Array.isArray(lesson?.check) ? lesson.check : [];

  if (!Number.isInteger(questionIndex) || questionIndex < 0 || questionIndex >= items.length) {
    return { ok: false, reason: "invalid_question" };
  }

  const item = items[questionIndex];
  const options = Array.isArray(item?.options) ? item.options : [];
  if (!Number.isInteger(choice) || choice < 0 || choice >= options.length) {
    return { ok: false, reason: "invalid_choice" };
  }

  const answer = typeof stored?.answer === "string" ? stored.answer : "";
  if (!answer) return { ok: false, reason: "missing_answer" };

  return {
    ok: true,
    correct: options[choice] === answer,
    answer,
    feedback: typeof stored?.feedback === "string" ? stored.feedback : "",
  };
}

/**
 * Whether a practise activity exists at this position. The model answer itself
 * is looked up separately, so this never touches answer text.
 */
export function practiseActivityAt(lesson, activityIndex) {
  const activities = splitPractise(lesson?.practise);

  if (!Number.isInteger(activityIndex) || activityIndex < 0 || activityIndex >= activities.length) {
    return { ok: false, reason: "invalid_activity" };
  }

  return { ok: true };
}

/** How many knowledge-check questions a lesson has, for validating an index. */
export function checkCount(lesson) {
  return Array.isArray(lesson?.check) ? lesson.check.length : 0;
}