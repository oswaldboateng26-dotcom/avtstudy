/**
 * What counts as a publishable free topic preview.
 *
 * A database record marked "published" is not evidence that the material is
 * ready to be read by the public, so a topic only becomes a preview when it
 * carries the parts a visitor can actually learn from: a written introduction,
 * real learning objectives, key terms and enough teaching notes to make a
 * useful sample. Everything here is client-safe and shared by the server
 * functions and the public pages, so the rule lives in exactly one place.
 */
export const PREVIEW_THRESHOLDS = {
  summary: 60,
  objectives: 3,
  terms: 3,
  notes: 800,
};

/** Which course owns a topic when two courses share identical content. */
const COURSE_PRIORITY = [
  "management and administration",
  "accounting",
  "digital data analytics",
  "digital software development",
];

export function slugify(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function courseSlug(spec) {
  return slugify(spec?.subject_name || spec?.title);
}

export function topicSlug(topic) {
  return slugify(topic?.title);
}

export function isPreviewReady(topic) {
  if (!topic || topic.status !== "published") return false;
  return (
    (topic.summary || "").trim().length >= PREVIEW_THRESHOLDS.summary &&
    (topic.learning_objectives || []).length >= PREVIEW_THRESHOLDS.objectives &&
    (topic.key_terms || []).length >= PREVIEW_THRESHOLDS.terms &&
    (topic.notes || "").trim().length >= PREVIEW_THRESHOLDS.notes
  );
}

/**
 * Only T Levels whose specification record is published and still open are
 * eligible. A course in development, coming soon at qualification level or
 * closed is never previewed, whatever its topics say.
 */
export function isPreviewableCourse(spec) {
  return (
    Boolean(spec) &&
    spec.qualification_type === "t_level" &&
    spec.verification_status === "published" &&
    spec.lifecycle !== "closed" &&
    spec.lifecycle !== "coming_soon"
  );
}

/**
 * Digital courses share their whole core component, so the same notes appear
 * under two subjects. Keying on the content keeps one address per piece of
 * writing instead of publishing the same page twice.
 */
export function contentKey(topic) {
  const notes = topic?.notes || "";
  return `${topicSlug(topic)}|${notes.length}|${notes.slice(0, 80)}`;
}

export function coursePriority(spec) {
  const index = COURSE_PRIORITY.indexOf((spec?.subject_name || "").toLowerCase());
  return index === -1 ? COURSE_PRIORITY.length : index;
}

/** The opening of the teaching notes, cut at a paragraph boundary. */
export function sampleExcerpt(notes, limit = 1100) {
  const text = (notes || "").trim();
  if (!text) return "";
  if (text.length <= limit) return text;
  const cut = text.slice(0, limit);
  const boundary = cut.lastIndexOf("\n\n");
  const body = boundary > limit * 0.5 ? cut.slice(0, boundary) : cut;
  return `${body.trimEnd()} …`;
}

/**
 * TRIAL — the five topics whose whole teaching notes are published free.
 *
 * A trial approved for the Management and Administration course: these previews
 * show the complete notes instead of an extract, so a visitor can judge the
 * writing before creating an account. Every other topic keeps its extract.
 *
 * Removing a line closes that topic again: the server then sends only the
 * extract, and nothing else in the app needs to change.
 */
export const TRIAL_FULL_NOTES = [
  { course: "management-and-administration", topic: "change-management-models-and-leading-change" },
  { course: "management-and-administration", topic: "people-teams-motivation-and-adapting-your-behaviour" },
  { course: "management-and-administration", topic: "organisational-types-purposes-and-cultures" },
  { course: "management-and-administration", topic: "project-planning-tools-and-risk" },
  { course: "management-and-administration", topic: "policies-procedures-and-workplace-documentation" },
];

/** Whether this one topic is on the full-notes trial. */
export function hasFullNotes(courseSlug, topicSlug) {
  return TRIAL_FULL_NOTES.some((entry) => entry.course === courseSlug && entry.topic === topicSlug);
}

/**
 * The public fields of one topic preview.
 *
 * Whitelisted field by field, so a field added to the Topic entity later cannot
 * leak by accident: lessons, lesson checks, questions, answers, flashcards,
 * record ids and student data are never copied here. A topic that is not
 * published returns null even if it is on the trial list.
 *
 * The full notes leave the server only for a trial topic. Every other topic
 * carries the bounded extract and no `notes` key at all.
 */
export function previewTopicFields(record, { courseSlug, topicSlug, component }) {
  if (!record || record.status !== "published") return null;
  const fullNotes = hasFullNotes(courseSlug, topicSlug);
  return {
    slug: topicSlug,
    title: record.title,
    component,
    specRef: record.spec_ref || "",
    summary: record.summary || "",
    objectives: (record.learning_objectives || []).slice(0, 8),
    keyTerms: (record.key_terms || []).slice(0, 12),
    examTips: (record.exam_tips || []).slice(0, 5),
    minutes: record.estimated_minutes || 0,
    lastVerified: record.last_verified || "",
    fullNotes,
    ...(fullNotes
      ? { notes: String(record.notes || "").trim() }
      : { sample: sampleExcerpt(record.notes) }),
  };
}

/** A search-result description that never stops mid-word. */
export function metaDescription(text, limit = 155) {
  const clean = String(text || "").replace(/\s+/g, " ").trim();
  if (clean.length <= limit) return clean;
  const cut = clean.slice(0, limit);
  const stop = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("? "));
  if (stop > limit * 0.55) return cut.slice(0, stop + 1);
  const space = cut.lastIndexOf(" ");
  return (space > limit * 0.6 ? cut.slice(0, space) : cut).replace(/[,;:.-]$/, "").trimEnd();
}