/**
 * Which curriculum topics a student may open.
 *
 * A topic becomes visible only once it is published. Anything else — drafted,
 * awaiting verification, verified but not yet released, needing updating — stays
 * reachable for administrators, who must be able to inspect and edit it.
 *
 * The rule lives here, in one place, for three reasons:
 *  - the server functions that load lesson content ask this module, so a draft is
 *    refused even though they read with the service role;
 *  - the client lists ask the same module, so a list can never disagree with what
 *    the server will allow;
 *  - the Topic entity's read rule states the same condition in the data layer, so
 *    a direct SDK read from the browser is filtered before any app code runs.
 *
 * It is deliberately free of server imports so it can be tested directly.
 */

export const PUBLISHED_STATUS = "published";

/** True only for the one status that means released to students. */
export function isTopicPublished(topic) {
  return Boolean(topic) && topic.status === PUBLISHED_STATUS;
}

export function isAdminUser(user) {
  return Boolean(user) && user.role === "admin";
}

/**
 * Published for everyone; every other status for administrators only.
 *
 * A missing record is never open — the caller has already failed to load it.
 */
export function canOpenTopic(topic, user) {
  if (!topic) return false;
  return isTopicPublished(topic) || isAdminUser(user);
}

/** The topics from a list a given user may see, in their original order. */
export function filterOpenTopics(topics, user) {
  const list = Array.isArray(topics) ? topics : [];
  return list.filter((topic) => canOpenTopic(topic, user));
}