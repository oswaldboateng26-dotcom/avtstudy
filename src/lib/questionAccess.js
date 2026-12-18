/**
 * Which questions a student may be marked on.
 *
 * A question is only usable while the topic it belongs to is open. While that
 * topic is unpublished the question is draft content: answering it would return
 * feedback on material the course has not released, and a written answer would
 * spend an AI marking call on it.
 *
 * A question that names no topic cannot be tied to a published topic, so it is
 * treated as draft content rather than assumed safe.
 */

import { canOpenTopic } from "./topicAccess.js";

export function canAnswerQuestion(question, topic, user) {
  if (!question) return false;
  if (!question.topic_id) return false;
  return canOpenTopic(topic, user);
}