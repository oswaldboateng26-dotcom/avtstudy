import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireUser } from "@/lib/auth-middleware";
import { filterReadableCards } from "@/lib/cardAccess";

/** A Base44 record id: never a path fragment, a wildcard or an operator. */
const Id = z
  .string()
  .trim()
  .min(8)
  .max(64)
  .regex(/^[A-Za-z0-9_-]+$/);

const asList = (page) => (Array.isArray(page) ? page : page?.items || []);

/**
 * The cards a student may revise.
 *
 * This is how a student's deck is filled, so it is where a draft is withheld: any
 * card whose topic is not published is dropped before the response is built. The
 * read runs with the service role, which is exactly why the check has to happen
 * here rather than relying on the entity.
 *
 * Only the unpublished topics are fetched, not the published ones — a single
 * small record today, against roughly ninety topics that each carry their lesson
 * bodies. That keeps this call cheap enough to run on every deck load.
 */
export const getFlashcards = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(
    z.object({
      specificationIds: z.array(Id).min(1).max(20),
      topicId: Id.optional(),
    }),
  )
  .handler(async ({ data, context }) => {
    const service = context.getBase44().asServiceRole;

    const filter = { specification_id: { $in: data.specificationIds } };
    if (data.topicId) filter.topic_id = data.topicId;

    const [cardPage, draftPage] = await Promise.all([
      service.entities.Flashcard.filter(filter, { limit: 600 }),
      service.entities.Topic.filter(
        { specification_id: { $in: data.specificationIds }, status: { $ne: "published" } },
        { limit: 100 },
      ),
    ]);

    const unpublishedTopicIds = new Set(asList(draftPage).map((topic) => topic.id));

    return { cards: filterReadableCards(asList(cardPage), context.user, unpublishedTopicIds) };
  });