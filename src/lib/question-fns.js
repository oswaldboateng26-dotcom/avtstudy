import { createServerFn } from "@tanstack/react-start";
import { setResponseStatus } from "@tanstack/react-start/server";
import { z } from "zod";
import { requireUser } from "@/lib/auth-middleware";
import {
  CHECK_LIMIT_PER_HOUR,
  MARK_LIMIT_PER_HOUR,
  MARK_SCHEMA,
  buildMarkPrompt,
  isOverLimit,
  markChoice,
  normaliseMark,
  revealFor,
  toPublicQuestions,
} from "@/lib/questionLogic";

/** A Base44 record id: never a path fragment, a wildcard or an operator. */
const Id = z
  .string()
  .trim()
  .min(8)
  .max(64)
  .regex(/^[A-Za-z0-9_-]+$/);

const fail = (status, message) => {
  setResponseStatus(status);
  return Object.assign(new Error(message), { status });
};

/**
 * Counts this student's recent calls and records a new one.
 *
 * A server function keeps no state between requests, so the count has to live
 * in the database: without it a script could loop these endpoints and walk the
 * whole bank. Marking is capped far lower than a lookup because each mark
 * spends AI credits.
 */
async function recordCall(service, userId, kind) {
  const since = new Date(Date.now() - 60 * 60 * 1000).toISOString();

  const [total, marks] = await Promise.all([
    service.entities.MarkEvent.count({ user_id: userId, created_date: { $gte: since } }),
    kind === "mark"
      ? service.entities.MarkEvent.count({ user_id: userId, kind: "mark", created_date: { $gte: since } })
      : Promise.resolve(0),
  ]);

  if (isOverLimit(total, CHECK_LIMIT_PER_HOUR)) return false;
  if (kind === "mark" && isOverLimit(marks, MARK_LIMIT_PER_HOUR)) return false;

  await service.entities.MarkEvent.create({ user_id: userId, kind });
  return true;
}

/**
 * Loads one question. Reads with the service role because the entity itself is
 * admin-only — the record is only ever turned into the whitelisted public
 * shape or a reveal payload, never returned raw.
 */
async function loadQuestion(service, questionId) {
  const question = await service.entities.Question.get(questionId).catch((error) => {
    if (error?.status === 404) return null;
    throw error;
  });
  if (!question) throw fail(404, "That question could not be found.");
  return question;
}

/**
 * Delivers questions for practice, exam preparation and topic pages.
 *
 * Returns only the fields needed to display a question. The answer, the model
 * answer, the mark scheme points and every piece of marking metadata stay on
 * the server; a student receives them only after answering, through the calls
 * below.
 */
export const getQuestions = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(
    z.object({
      specificationIds: z.array(Id).max(20).optional(),
      topicId: Id.optional(),
      limit: z.number().int().min(1).max(300).optional(),
    }),
  )
  .handler(async ({ data, context }) => {
    const filter = {};
    if (data.topicId) filter.topic_id = data.topicId;
    if (data.specificationIds && data.specificationIds.length) {
      filter.specification_id = { $in: data.specificationIds };
    }
    // A caller must name a course or a topic; there is no "give me everything".
    if (!Object.keys(filter).length) return { questions: [] };

    // The entity is admin-only; the whitelist below is what limits what a
    // student receives, so the read itself has to run with the service role.
    const page = await context
      .getBase44()
      .asServiceRole.entities.Question.filter(filter, { limit: data.limit || 200 });

    const items = Array.isArray(page) ? page : page?.items || [];
    return { questions: toPublicQuestions(items) };
  });

/**
 * Marks a multiple-choice answer on the server.
 *
 * The choice is validated against the question's own options and compared with
 * the stored key. The student is sent the correct answer and the explanation
 * only once they have committed to a choice.
 */
export const checkMultipleChoice = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(z.object({ questionId: Id, choiceIndex: z.number().int().min(0).max(9) }))
  .handler(async ({ data, context }) => {
    const base44 = context.getBase44();

    if (!(await recordCall(base44.asServiceRole, context.user.id, "check"))) {
      throw fail(429, "You have checked a lot of answers in the last hour. Take a short break and try again.");
    }

    const question = await loadQuestion(base44.asServiceRole, data.questionId);
    const marked = markChoice(question, data.choiceIndex);

    if (!marked.ok) {
      throw fail(400, marked.reason === "invalid_choice"
        ? "That option is not one of this question's choices."
        : "This question cannot be checked automatically.");
    }

    return { correct: marked.correct, reveal: marked.reveal };
  });

/**
 * The model answer for a question the student has already worked on.
 *
 * Used when marking is unavailable and the student chooses to compare their
 * answer themselves. One question per call, so the bank cannot be walked in a
 * single request.
 */
export const revealAnswer = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(z.object({ questionId: Id }))
  .handler(async ({ data, context }) => {
    const base44 = context.getBase44();

    if (!(await recordCall(base44.asServiceRole, context.user.id, "reveal"))) {
      throw fail(429, "You have opened a lot of model answers in the last hour. Take a short break and try again.");
    }

    const question = await loadQuestion(base44.asServiceRole, data.questionId);
    return { reveal: revealFor(question) };
  });

/**
 * Marks a written answer.
 *
 * The question is loaded here and every marking criterion comes from the stored
 * record: the prompt, the mark scheme points, the marks available and the model
 * answer. The browser sends a question id and the student's words, and nothing
 * else — so a caller cannot widen the scheme, raise the total, or post a score.
 * The awarded marks are clamped to the question's own total.
 */
export const markAnswer = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(
    z.object({
      questionId: Id,
      answer: z.string().trim().min(1).max(3000),
    }),
  )
  .handler(async ({ data, context }) => {
    const base44 = context.getBase44();

    if (!(await recordCall(base44.asServiceRole, context.user.id, "mark"))) {
      throw fail(429, "You have marked a lot of answers in the last hour. Try again a little later.");
    }

    const question = await loadQuestion(base44.asServiceRole, data.questionId);

    if (question.type === "mcq") {
      throw fail(400, "Multiple-choice questions are checked, not marked.");
    }

    const { prompt, total } = buildMarkPrompt(question, data.answer);

    const raw = await base44.asServiceRole.integrations.Core.InvokeLLM({
      prompt,
      model: "gemini_3_flash",
      response_json_schema: MARK_SCHEMA,
    });

    const result = normaliseMark(raw, total);
    return { ...result, reveal: revealFor(question) };
  });