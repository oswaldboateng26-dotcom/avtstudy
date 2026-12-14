import { isBetaCourse, specAvailability } from "@/lib/catalogue";
import {
  contentKey,
  coursePriority,
  courseSlug,
  isPreviewReady,
  isPreviewableCourse,
  topicSlug,
} from "@/lib/publicTopics";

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
export function publicCourses(courses) {
  return courses.map((course) => ({
    ...course,
    topics: course.topics.map(({ id, ...rest }) => rest),
  }));
}