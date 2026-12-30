import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireUser } from "@/lib/auth-middleware";

/**
 * The topic records the dashboard needs, and only the fields it reads.
 *
 * A Topic carries its full lesson bodies and revision notes. Measured across the
 * published catalogue: 90 topics weigh 687 KB, while the six fields the dashboard
 * actually uses come to 29 KB — so fetching the records in the browser meant
 * downloading about 95% of that payload purely to count topics per specification
 * and read a title.
 *
 * The filter, the limit and the order are exactly those of the original query, so
 * every dashboard calculation sees the same values it did before; only the fields
 * nothing reads are left on the server. Runs as the signed-in student, so the
 * entity's access rules apply as they always did.
 */
export const getDashboardTopics = createServerFn({ method: "POST" })
  .middleware([requireUser])
  // 50 matches the enrolment limit the study hook loads, so the call can never
  // be rejected for a student who genuinely has that many courses.
  .validator(z.object({ specificationIds: z.array(z.string().max(64)).max(50) }))
  .handler(async ({ data, context }) => {
    const page = await context.getBase44().entities.Topic.filter(
      // Published only, so a draft topic can never appear in a student's counts.
      // The entity's read rule says the same thing; stating it here keeps the
      // dashboard correct even for an administrator whose own dashboard is the
      // student view.
      { specification_id: { $in: data.specificationIds }, status: "published" },
      { limit: 400 },
    );
    const topics = Array.isArray(page) ? page : page?.items || [];

    return topics.map((topic) => ({
      id: topic.id,
      title: topic.title,
      specification_id: topic.specification_id,
      summary: topic.summary,
      component_name: topic.component_name,
      sort_order: topic.sort_order,
      // Outline only, for "next lesson" and completed-topic counts.
      lessons: (topic.lessons || []).map(({ key, title, objective, minutes }) => ({ key, title, objective, minutes })),
    }));
  });