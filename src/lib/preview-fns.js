import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { isBetaCourse, specAvailability } from "@/lib/catalogue";
import {
  contentKey,
  coursePriority,
  courseSlug,
  isPreviewReady,
  isPreviewableCourse,
  sampleExcerpt,
  topicSlug,
} from "@/lib/publicTopics";

/*
 * A one-minute, success-only memo of the preview index.
 *
 * The index is public catalogue data: it is built from published specifications
 * and topics only, read with the service role, and no user, token or search
 * input feeds it — so one copy is identical for every visitor and safe to reuse.
 *
 * It is deliberately best-effort. Module memory is not shared between requests
 * or isolates, so a miss simply re-reads, and the TTL bounds how long a newly
 * published topic can take to appear. A failed read is never stored: the entry
 * is written only after the reads resolve, and the in-flight promise is dropped
 * either way, so a rejection cannot be handed to the next request. Treat the
 * returned value as read-only — callers project their own copies from it.
 */
const PREVIEW_INDEX_TTL_MS = 60_000;

let previewIndex = { value: null, expiresAt: 0 };
let previewIndexInFlight = null;

/**
 * The single list of public topic previews. One pass over the published T Level
 * specifications, so the hub, the catalogue badges and every topic page all
 * agree on which topics are readable without an account.
 *
 * Records are read with the service role because the selection spans several
 * specifications, but only the whitelisted fields leave this module — no
 * lessons, no questions, no student records.
 */
export async function buildPreviewIndex(base44) {
  if (previewIndex.value && previewIndex.expiresAt > Date.now()) return previewIndex.value;
  if (previewIndexInFlight) return previewIndexInFlight;

  previewIndexInFlight = readPreviewIndex(base44)
    .then((value) => {
      previewIndex = { value, expiresAt: Date.now() + PREVIEW_INDEX_TTL_MS };
      return value;
    })
    .finally(() => {
      previewIndexInFlight = null;
    });

  return previewIndexInFlight;
}

async function readPreviewIndex(base44) {
  const specPage = await base44.asServiceRole.entities.Specification.filter(
    { qualification_type: "t_level", verification_status: "published" },
    { limit: 60 },
  );
  const specs = (Array.isArray(specPage) ? specPage : specPage?.items || [])
    .filter(isPreviewableCourse)
    .sort(
      (a, b) =>
        coursePriority(a) - coursePriority(b) ||
        (a.subject_name || "").localeCompare(b.subject_name || ""),
    );

  if (!specs.length) return [];

  // One query for every topic on those specifications, rather than one per
  // course: the catalogue and the hub both build this index on every request.
  const topicPage = await base44.asServiceRole.entities.Topic.filter(
    { specification_id: { $in: specs.map((spec) => spec.id) }, status: "published" },
    { limit: 400 },
  );
  const allTopics = Array.isArray(topicPage) ? topicPage : topicPage?.items || [];

  const seen = new Map();
  const courses = [];

  for (const spec of specs) {
    const topics = allTopics
      .filter((topic) => topic.specification_id === spec.id)
      .filter(isPreviewReady)
      .sort((a, b) => (a.sort_order || 0) - (b.sort_order || 0));

    const owned = [];
    for (const topic of topics) {
      const key = contentKey(topic);
      const owner = seen.get(key);
      if (owner) {
        if (!owner.sharedWith.includes(spec.subject_name)) owner.sharedWith.push(spec.subject_name);
        continue;
      }
      const entry = {
        id: topic.id,
        slug: topicSlug(topic),
        title: topic.title,
        specRef: topic.spec_ref || "",
        component: topic.component_name || "Course content",
        minutes: topic.estimated_minutes || 0,
        sharedWith: [],
      };
      seen.set(key, entry);
      owned.push(entry);
    }

    if (!owned.length) continue;

    courses.push({
      slug: courseSlug(spec),
      name: spec.subject_name,
      awardingBody: spec.awarding_body || "",
      code: spec.code || "",
      availability: specAvailability(spec),
      open: isBetaCourse(spec),
      topics: owned,
    });
  }

  return courses;
}

/** Public shape: internal record ids never leave the server. */
function publicCourses(courses) {
  return courses.map((course) => ({
    ...course,
    topics: course.topics.map(({ id, ...rest }) => rest),
  }));
}

/**
 * The public list of free topic previews: one shape for the hub, the catalogue
 * badges and the topic pages, so nothing can advertise a preview that does not
 * exist. No student data and no internal record ids are returned.
 */
export const getPublicPreviewIndex = createServerFn({ method: "GET" }).handler(async ({ context }) => {
  const courses = publicCourses(await buildPreviewIndex(context.getBase44()));
  return {
    courses,
    totalTopics: courses.reduce((total, course) => total + course.topics.length, 0),
  };
});

/**
 * One free topic preview, whitelisted field by field. Lessons, questions,
 * flashcards and progress are never read here: a visitor gets the introduction,
 * objectives, key terms and a bounded extract of the teaching notes.
 */
export const getPublicTopicPreview = createServerFn({ method: "GET" })
  .validator(z.object({ course: z.string().max(120), topic: z.string().max(160) }))
  .handler(async ({ data, context }) => {
    const base44 = context.getBase44();
    const courses = await buildPreviewIndex(base44);
    const course = courses.find((entry) => entry.slug === data.course);
    if (!course) return null;
    const entry = course.topics.find((topic) => topic.slug === data.topic);
    if (!entry) return null;

    const record = await base44.asServiceRole.entities.Topic.get(entry.id).catch((error) => {
      if (error.status === 404) return null;
      throw error;
    });
    if (!record) return null;

    return {
      course: {
        slug: course.slug,
        name: course.name,
        awardingBody: course.awardingBody,
        code: course.code,
        availability: course.availability,
        open: course.open,
        topicCount: course.topics.length,
      },
      topic: {
        slug: entry.slug,
        title: record.title,
        component: entry.component,
        specRef: record.spec_ref || "",
        summary: record.summary || "",
        objectives: (record.learning_objectives || []).slice(0, 8),
        keyTerms: (record.key_terms || []).slice(0, 12),
        examTips: (record.exam_tips || []).slice(0, 5),
        minutes: record.estimated_minutes || 0,
        lastVerified: record.last_verified || "",
        sample: sampleExcerpt(record.notes),
      },
      sharedWith: entry.sharedWith,
      siblings: course.topics
        .filter((topic) => topic.slug !== entry.slug && topic.component === entry.component)
        .map(({ id, ...rest }) => rest),
    };
  });