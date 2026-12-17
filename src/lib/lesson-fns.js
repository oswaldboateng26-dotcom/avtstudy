import { createServerFn } from "@tanstack/react-start";
import { setResponseStatus } from "@tanstack/react-start/server";
import { z } from "zod";
import { requireUser } from "@/lib/auth-middleware";
import { recordCall } from "@/lib/rateLimit.server";
import { markCheckItem, practiseAnswerAt, toPublicTopic } from "@/lib/lessonLogic";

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

/**
 * Loads a topic with the service role. The record holds the lesson answers, so
 * it is only ever turned into the whitelisted public shape below or used to
 * mark one question — never returned raw.
 */
async function loadTopic(service, topicId) {
  const topic = await service.entities.Topic.get(topicId).catch((error) => {
    if (error?.status === 404) return null;
    throw error;
  });
  if (!topic) throw fail(404, "That topic could not be found.");
  return topic;
}

function lessonIn(topic, lessonKey) {
  const lessons = Array.isArray(topic?.lessons) ? topic.lessons : [];
  const lesson = lessons.find((item) => item?.key === lessonKey);
  if (!lesson) throw fail(404, "That lesson could not be found.");
  return lesson;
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
    const topic = await loadTopic(context.getBase44().asServiceRole, data.topicId);
    return { topic: toPublicTopic(topic) };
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

    const topic = await loadTopic(base44.asServiceRole, data.topicId);
    const lesson = lessonIn(topic, data.lessonKey);
    const marked = markCheckItem(lesson, data.questionIndex, data.choice);

    if (!marked.ok) {
      throw fail(400, marked.reason === "invalid_choice"
        ? "That option is not one of this question's choices."
        : "That question could not be checked.");
    }

    return { correct: marked.correct, answer: marked.answer, feedback: marked.feedback };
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

    const topic = await loadTopic(base44.asServiceRole, data.topicId);
    const lesson = lessonIn(topic, data.lessonKey);
    const revealed = practiseAnswerAt(lesson, data.activityIndex);

    if (!revealed.ok) throw fail(400, "That activity could not be found.");

    return { answer: revealed.answer };
  });