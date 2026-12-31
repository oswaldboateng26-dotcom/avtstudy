import { createServerFn } from "@tanstack/react-start";
import { setResponseStatus } from "@tanstack/react-start/server";
import { z } from "zod";
import { requireUser } from "@/lib/auth-middleware";
import {
  MARK_SCHEMA,
  buildMarkPrompt,
  markChoice,
  normaliseMark,
  revealFor,
  toPublicQuestions,
} from "@/lib/questionLogic";
import { recordCall } from "@/lib/rateLimit.server";
import { canAnswerQuestion } from "@/lib/questionAccess";
import { xpForResult } from "@/lib/study";
import { grantXp } from "@/lib/xp.server";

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
 * Loads one question. Reads with the service role because the entity itself is
 * admin-only — the record is only ever turned into the whitelisted public
 * shape or a reveal payload, never returned raw.
 */
async function loadTopicOf(service, topicId) {
  if (!topicId) return null;
  return service.entities.Topic.get(topicId).catch((error) => {
    if (error?.status === 404) return null;
    throw error;
  });
}

/**
 * Loads one question together with the topic it belongs to.
 *
 * A question is only usable while its topic is open. While the topic is
 * unpublished the question is draft content, so it is refused exactly like a
 * missing record — before any marking happens, and before a written answer
 * spends an AI call on it.
 */
async function loadQuestion(service, questionId, user) {
  const question = await service.entities.Question.get(questionId).catch((error) => {
    if (error?.status === 404) return null;
    throw error;
  });
  if (!question) throw fail(404, "That question could not be found.");

  const topic = await loadTopicOf(service, question.topic_id);
  if (!canAnswerQuestion(question, topic, user)) throw fail(404, "That question could not be found.");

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
    const service = context.getBase44().asServiceRole;
    const page = await service.entities.Question.filter(filter, { limit: data.limit || 200 });
    const items = Array.isArray(page) ? page : page?.items || [];

    // A question belonging to an unpublished topic is draft content, so it is
    // removed before the whitelist is applied. The lookup asks only for the
    // topics that are not published — a single small record today — so this
    // costs one cheap query rather than reading every topic in the course.
    const specIds = data.specificationIds?.length
      ? data.specificationIds
      : [...new Set(items.map((item) => item.specification_id).filter(Boolean))];

    let blockedTopicIds = new Set();
    if (specIds.length && items.length) {
      const draftPage = await service.entities.Topic.filter(
        { specification_id: { $in: specIds }, status: { $ne: "published" } },
        { limit: 100 },
      );
      const drafts = Array.isArray(draftPage) ? draftPage : draftPage?.items || [];
      blockedTopicIds = new Set(drafts.map((topic) => topic.id));
    }

    const allowed = items.filter((item) => !blockedTopicIds.has(item.topic_id));
    return { questions: toPublicQuestions(allowed) };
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

    const question = await loadQuestion(base44.asServiceRole, data.questionId, context.user);
    const marked = markChoice(question, data.choiceIndex);

    if (!marked.ok) {
      throw fail(400, marked.reason === "invalid_choice"
        ? "That option is not one of this question's choices."
        : "This question cannot be checked automatically.");
    }

    // Awarded from the server's own mark, so the browser cannot name an amount.
    const award = await grantXp(base44.asServiceRole, context.user.id, xpForResult(marked.correct));

    return { correct: marked.correct, reveal: marked.reveal, award };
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

    const question = await loadQuestion(base44.asServiceRole, data.questionId, context.user);
    return { reveal: revealFor(question) };
  });

/**
 * Whether a marked answer counts as passed: at least half of the available marks.
 * Kept outside the marking handler so the handler itself takes no score from the
 * caller and reads none from the request.
 */
const passedMark = (result) => (result.total ? result.awarded * 2 >= result.total : false);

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

    const question = await loadQuestion(base44.asServiceRole, data.questionId, context.user);

    if (question.type === "mcq") {
      throw fail(400, "Multiple-choice questions are checked, not marked.");
    }

    const { prompt, total } = buildMarkPrompt(question, data.answer);

    // Written-response marking needs stronger reasoning than routine tutor
    // chat. The stored mark scheme remains authoritative and normaliseMark
    // still clamps the returned score to the question's real maximum.
    const raw = await base44.asServiceRole.integrations.Core.InvokeLLM({
      prompt,
      model: "gpt_6_sol",
      response_json_schema: MARK_SCHEMA,
    });

    const result = normaliseMark(raw, total);
    const award = await grantXp(base44.asServiceRole, context.user.id, xpForResult(passedMark(result)));

    return { ...result, reveal: revealFor(question), award };
  });