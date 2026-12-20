import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireUser } from "@/lib/auth-middleware";
import { httpError } from "@/lib/httpError";
import { asItems } from "@/lib/study";
import { managementAndAdministration } from "@/lib/content/tlevel-management/index";

const SPEC_CODE = "8715";
const CORE_COMPONENT = "Core component — examined content";
const MAX_DRAFT_RECORD_BYTES = 80_000;

function splitTopicLessons(payload) {
  const parts = [];
  let current = [];
  for (const lesson of payload.lessons || []) {
    const candidate = [...current, lesson];
    const size = new TextEncoder().encode(JSON.stringify({ ...payload, lessons: candidate })).length;
    if (current.length && size > MAX_DRAFT_RECORD_BYTES) {
      parts.push(current);
      current = [lesson];
    } else {
      current = candidate;
    }
  }
  if (current.length || !parts.length) parts.push(current);
  return parts;
}

function requireAdmin(user) {
  if (!user || user.role !== "admin") throw httpError(403, "This area is for administrators.");
}

function validateCourseTopics(topics) {
  const problems = [];
  const refs = new Set();
  let lessonCount = 0;
  let knowledgeCheckCount = 0;
  let modelAnswerCount = 0;

  for (const topic of topics) {
    if (!topic.ref || refs.has(topic.ref)) problems.push(`Missing or duplicate topic reference: ${topic.ref || "(blank)"}`);
    refs.add(topic.ref);
    if (!Array.isArray(topic.lessons) || topic.lessons.length === 0) {
      problems.push(`No authored lessons for ${topic.ref}`);
      continue;
    }
    const keys = new Set();
    for (const lesson of topic.lessons) {
      lessonCount += 1;
      if (!lesson.key || keys.has(lesson.key)) problems.push(`Missing or duplicate lesson key: ${topic.ref}/${lesson.key || "(blank)"}`);
      keys.add(lesson.key);
      if (!lesson.objective || (lesson.understand || "").length < 500 || (lesson.example || "").length < 100 || (lesson.practise || "").length < 100) {
        problems.push(`Incomplete teaching structure: ${topic.ref}/${lesson.key}`);
      }
      if (!/\*\*Model answers?\*\*/i.test(lesson.practise || "")) {
        problems.push(`Missing model answer: ${topic.ref}/${lesson.key}`);
      } else {
        modelAnswerCount += 1;
      }
      if (!Array.isArray(lesson.check) || lesson.check.length < 3) {
        problems.push(`Fewer than three knowledge checks: ${topic.ref}/${lesson.key}`);
      } else {
        for (const [index, question] of lesson.check.entries()) {
          knowledgeCheckCount += 1;
          if (!question.prompt || !Array.isArray(question.options) || question.options.length < 3 ||
              !question.answer || !question.options.includes(question.answer) || !question.feedback) {
            problems.push(`Invalid knowledge check: ${topic.ref}/${lesson.key}/${index + 1}`);
          }
        }
      }
      if (!Array.isArray(lesson.recap) || lesson.recap.length < 3) {
        problems.push(`Fewer than three recap points: ${topic.ref}/${lesson.key}`);
      }
    }
  }

  if (topics.length !== 14) problems.push(`Expected 14 core and employer-set project topics; found ${topics.length}`);
  if (lessonCount !== 44) problems.push(`Expected 44 lessons; found ${lessonCount}`);
  if (knowledgeCheckCount !== 160) problems.push(`Expected 160 knowledge checks; found ${knowledgeCheckCount}`);
  return { ok: problems.length === 0, problems, lessonCount, knowledgeCheckCount, modelAnswerCount };
}

export const getManagementCourseDrafts = createServerFn({ method: "GET" })
  .middleware([requireUser])
  .handler(async ({ context }) => {
    requireAdmin(context.user);
    const base44 = context.getBase44().asServiceRole;
    const specs = asItems(await base44.entities.Specification.filter({ code: SPEC_CODE }, { limit: 5 }));
    if (specs.length !== 1) return { specificationId: "", drafts: [], error: "The 8715 specification is missing or duplicated." };
    const drafts = asItems(await base44.entities.ManagementCourseDraft.filter(
      { specification_id: specs[0].id },
      { limit: 200 },
    ));
    return { specificationId: specs[0].id, drafts };
  });

export const stageManagementCourseDrafts = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(z.object({}))
  .handler(async ({ context }) => {
    requireAdmin(context.user);
    const base44 = context.getBase44().asServiceRole;
    const specs = asItems(await base44.entities.Specification.filter({ code: SPEC_CODE }, { limit: 5 }));
    if (specs.length !== 1) {
      return { ok: false, message: "The 8715 specification is missing or duplicated. Nothing was staged." };
    }
    const spec = specs[0];
    const pendingDrafts = asItems(await base44.entities.ManagementCourseDraft.filter(
      { specification_id: spec.id, status: "pending_review" },
      { limit: 200 },
    ));
    if (pendingDrafts.length) {
      return {
        ok: false,
        message: `There are already ${pendingDrafts.length} pending course-review records. Review or reject that batch before staging another copy. Nothing was changed.`,
      };
    }
    const topics = managementAndAdministration.topics.filter(
      (topic) => topic.component === CORE_COMPONENT || topic.ref === "Employer-set project",
    );
    const validation = validateCourseTopics(topics);
    if (!validation.ok) {
      return { ok: false, message: "The source course failed its content-quality gate. Nothing was staged.", problems: validation.problems };
    }

    const existingTopics = asItems(await base44.entities.Topic.filter({ specification_id: spec.id }, { limit: 400 }));
    const existingByRef = Object.fromEntries(existingTopics.map((topic) => [topic.spec_ref, topic]));
    const components = asItems(await base44.entities.SpecComponent.filter({ specification_id: spec.id }, { limit: 100 }));
    const componentByName = Object.fromEntries(components.map((component) => [component.name, component]));
    const runId = `management_draft_${crypto.randomUUID()}`;
    const staged = [];

    for (const [index, source] of topics.entries()) {
      const existing = existingByRef[source.ref] || null;
      const basePayload = {
        specification_id: spec.id,
        component_id: existing?.component_id || componentByName[source.component]?.id || "",
        component_name: source.component || "",
        title: source.title,
        spec_ref: source.ref,
        sort_order: index + 1,
        summary: source.summary || "",
        notes: source.notes || "",
        learning_objectives: source.objectives || [],
        key_terms: source.keyTerms || [],
        misconceptions: source.misconceptions || [],
        exam_tips: source.examTips || [],
        assessment_objectives: source.assessmentObjectives || [],
        estimated_minutes: source.minutes || 0,
        lessons: source.lessons || [],
      };
      const lessonParts = splitTopicLessons(basePayload);
      for (const [partIndex, lessons] of lessonParts.entries()) {
        const payload = {
          ...basePayload,
          lessons,
          review_part: { index: partIndex + 1, total: lessonParts.length },
        };
        staged.push(await base44.entities.ManagementCourseDraft.create({
          specification_id: spec.id,
          run_id: runId,
          topic_ref: source.ref,
          topic_title: source.title,
          existing_topic_id: existing?.id || "",
          existing_status: existing?.status || "",
          proposed_status: existing?.status || "draft_created",
          topic_payload: payload,
          part_index: partIndex + 1,
          part_count: lessonParts.length,
          lesson_count: lessons.length,
          knowledge_check_count: lessons.reduce((sum, lesson) => sum + lesson.check.length, 0),
          model_answer_count: lessons.filter((lesson) => /\*\*Model answers?\*\*/i.test(lesson.practise || "")).length,
          status: "pending_review",
          review_note: "",
          source_version: "City & Guilds 8715 v1.5",
        }));
      }
    }

    return {
      ok: true,
      runId,
      topicCount: topics.length,
      draftRecordCount: staged.length,
      lessonCount: validation.lessonCount,
      knowledgeCheckCount: validation.knowledgeCheckCount,
      modelAnswerCount: validation.modelAnswerCount,
      message: "The full core course has been staged for administrator review. No Topic, LessonAnswer, student progress or publication record was changed.",
    };
  });

export const decideManagementCourseDraft = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(z.object({
    draftId: z.string().min(1).max(128),
    decision: z.enum(["approved", "rejected"]),
    note: z.string().max(2000).optional(),
  }))
  .handler(async ({ data, context }) => {
    requireAdmin(context.user);
    const base44 = context.getBase44().asServiceRole;
    const draft = await base44.entities.ManagementCourseDraft.get(data.draftId);
    if (!draft || draft.status !== "pending_review") {
      throw httpError(409, "This draft has already been reviewed or no longer exists.");
    }
    const related = asItems(await base44.entities.ManagementCourseDraft.filter(
      { run_id: draft.run_id, topic_ref: draft.topic_ref, status: "pending_review" },
      { limit: 20 },
    ));
    const results = await Promise.all(related.map((item) => base44.entities.ManagementCourseDraft.update(item.id, {
      status: data.decision,
      review_note: [item.review_note, data.note].filter(Boolean).join("\n\n"),
    })));
    return { ok: true, updatedParts: results.length, draft: results[0] || draft };
  });