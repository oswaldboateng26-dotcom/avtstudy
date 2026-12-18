/**
 * Which flashcards a student may read.
 *
 * A curriculum card belongs to a topic, so it is only readable while that topic
 * is published. A card the student wrote themselves is theirs to read, whatever
 * the topic's status.
 *
 * The rule lives here, in one place, for three reasons:
 *  - the server function that delivers cards asks this module, so a draft is
 *    withheld even though it reads with the service role;
 *  - the Flashcard entity's own read rule admits only a card's author and
 *    administrators, so a direct SDK read cannot reach a curriculum card at all;
 *    this module is what decides which cards the endpoint delivers;
 *  - tests exercise it directly, because it is free of server imports.
 *
 * The third argument is the set of topic ids that are NOT published. Passing the
 * blocklist rather than the published list is deliberate: a course has around
 * ninety topics and each carries its lesson bodies, so reading them all on every
 * deck load would cost far more than asking for the one draft. Callers build the
 * set from a filtered query, never from the whole course.
 */

import { isAdminUser } from "./topicAccess.js";

/** A card written by the platform for a topic, as opposed to the student's own. */
export function isCurriculumCard(card) {
  return Boolean(card) && card.is_custom !== true;
}

/**
 * Published-topic curriculum cards for anyone signed in, a student's own cards
 * for that student, and everything for an administrator.
 *
 * A signed-out visitor reads no curriculum card: cards sit behind a course.
 */
export function canReadCard(card, user, unpublishedTopicIds) {
  if (!card) return false;
  if (isAdminUser(user)) return true;
  if (!user || !user.id) return false;
  if (card.is_custom === true) return card.created_by_id === user.id;
  return !unpublishedTopicIds.has(card.topic_id);
}

/** The cards from a list a given user may read, in their original order. */
export function filterReadableCards(cards, user, unpublishedTopicIds) {
  const list = Array.isArray(cards) ? cards : [];
  return list.filter((card) => canReadCard(card, user, unpublishedTopicIds));
}