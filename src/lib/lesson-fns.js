import { createServerFn } from "@tanstack/react-start";
import { setResponseStatus } from "@tanstack/react-start/server";
import { z } from "zod";
import { requireUser } from "@/lib/auth-middleware";
import { recordCall } from "@/lib/rateLimit.server";
import { markCheckItem, practiseActivityAt, toPublicTopic } from "@/lib/lessonLogic";
import { canOpenTopic } from "@/lib/topicAccess";
import { xpForResult } from "@/lib/study";
import { grantXp } from "@/lib/xp.server";

/** A Base44 record id: never a path fragment, a wildcard or an operator. */
const Id = z
  .string()
  .trim()
  .min(8)
  .max(64)
  .regex(/^[A-Za-z0-9_-]+$/);

/** A lesson key as written in the content files, e.g. "l1". */
const LessonKey = z
  .string()
  .trim()
  .min(1)
  .max(40)
  .regex(/^[A-Za-z0-9_-]+$/);

const fail = (status, message) => {
  setResponseStatus(status);
  return Object.assign(new Error(message), { status });
};

const asList = (page) => (Array.isArray(page) ? page : page?.items || []);

/**
 * Loads a topic with the service role. The record no longer carries answers, but
 * it is still only ever turned into the whitelisted public shape below or used
 * to validate a question index — never returned raw.
 */
async function loadTopic(service, topicId, user) {
  const topic = await service.entities.Topic.get(topicId).catch((error) => {
    if (error?.status === 404) return null;
    throw error;
  });
  // A topic that is not published is refused exactly like one that does not
  // exist, so a student cannot tell a draft from a missing record. This runs on
  // every content path below, and it is checked here rather than in the browser
  // because these calls read with the service role.
  if (!topic || !canOpenTopic(topic, user)) throw fail(404, "That topic could not be found.");
  return topic;
}

function lessonIn(topic, lessonKey) {
  const lessons = Array.isArray(topic?.lessons) ? topic.lessons : [];
  const lesson = lessons.find((item) => item?.key === lessonKey);
  if (!lesson) throw fail(404, "That lesson could not be found.");
  return lesson;
}

/** One stored answer row, read with the service role. */
async function answerFor(service, topicId, lessonKey, kind, position) {
  const page = await service.entities.LessonAnswer.filter(
    { topic_id: topicId, lesson_key: lessonKey, kind, position },
    { limit: 1 },
  );
  return asList(page)[0] || null;
}

/**
 * Which practise activities have a model answer, per lesson.
 *
 * Only the positions are collected — the answer text is discarded here and never
 * reaches the browser through this path.
 */
async function answersForTopic(service, topicId) {
  const page = await service.entities.LessonAnswer.filter({ topic_id: topicId }, { limit: 500 });
  const byLesson = {};

  for (const row of asList(page)) {
    if (row.kind !== "practise") continue;
    if (!byLesson[row.lesson_key]) byLesson[row.lesson_key] = new Set();
    byLesson[row.lesson_key].add(`practise:${row.position}`);
  }

  return byLesson;
}

/**
 * A topic as a student may see it.
 *
 * The lessons arrive without the knowledge-check answers, without their
 * explanations, and without the practise model answers. Those are delivered by
 * the calls below, only after the student has answered or asked to compare.
 */
export const getTopic = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(z.object({ topicId: Id }))
  .handler(async ({ data, context }) => {
    const service = context.getBase44().asServiceRole;
    const [topic, answers] = await Promise.all([
      loadTopic(service, data.topicId, context.user),
      answersForTopic(service, data.topicId),
    ]);
    return { topic: toPublicTopic(topic, answers) };
  });

/**
 * Marks one knowledge-check question on the server and returns the correct
 * option with its explanation. Nothing the browser claims about being correct
 * is accepted.
 */
export const checkLessonQuestion = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(
    z.object({
      topicId: Id,
      lessonKey: LessonKey,
      questionIndex: z.number().int().min(0).max(20),
      choice: z.number().int().min(0).max(9),
    }),
  )
  .handler(async ({ data, context }) => {
    const base44 = context.getBase44();

    if (!(await recordCall(base44.asServiceRole, context.user.id, "check"))) {
      throw fail(429, "You have checked a lot of answers in the last hour. Take a short break and try again.");
    }

    const service = base44.asServiceRole;
    const topic = await loadTopic(service, data.topicId, context.user);
    const lesson = lessonIn(topic, data.lessonKey);
    const stored = await answerFor(service, topic.id, data.lessonKey, "check", data.questionIndex);
    const marked = markCheckItem(lesson, data.questionIndex, data.choice, stored);

    if (!marked.ok) {
      if (marked.reason === "invalid_choice") throw fail(400, "That option is not one of this question's choices.");
      if (marked.reason === "missing_answer") throw fail(404, "That question has no stored answer.");
      throw fail(400, "That question could not be checked.");
    }

    // The award is decided here, from the mark the server just made: 10 for a
    // correct option, 5 for the attempt. The browser cannot name an amount.
    const award = await grantXp(service, context.user.id, xpForResult(marked.correct));

    return { correct: marked.correct, answer: marked.answer, feedback: marked.feedback, award };
  });

/**
 * The model answer for one practise activity, delivered only when the student
 * asks to compare — one activity per call.
 */
export const revealPractise = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(
    z.object({
      topicId: Id,
      lessonKey: LessonKey,
      activityIndex: z.number().int().min(0).max(20),
    }),
  )
  .handler(async ({ data, context }) => {
    const base44 = context.getBase44();

    if (!(await recordCall(base44.asServiceRole, context.user.id, "reveal"))) {
      throw fail(429, "You have opened a lot of model answers in the last hour. Take a short break and try again.");
    }

    const service = base44.asServiceRole;
    const topic = await loadTopic(service, data.topicId, context.user);
    const lesson = lessonIn(topic, data.lessonKey);

    if (!practiseActivityAt(lesson, data.activityIndex).ok) {
      throw fail(400, "That activity could not be found.");
    }

    const stored = await answerFor(service, topic.id, data.lessonKey, "practise", data.activityIndex);
    if (!stored) throw fail(404, "This activity is marked by discussion and has no model answer.");

    return { answer: stored.answer };
  });