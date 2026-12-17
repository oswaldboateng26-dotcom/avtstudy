/**
 * The topic record a completed lesson produces.
 *
 * Every lesson's measured minutes are added to the topic's running total, so a
 * topic's study time reflects all the lessons finished inside it, not just the
 * first one. The status only ever rises from "not_started" to "learning": a
 * finished lesson is evidence of study, not proof of understanding, so practice
 * and flashcards are what take a topic further. A status that has already moved
 * on is left exactly as it was.
 */
export function topicProgressAfterLesson(progress, minutes, now = new Date().toISOString()) {
  const current = progress?.status || "not_started";
  const added = Number(minutes);
  return {
    status: current === "not_started" ? "learning" : current,
    minutes_studied: (Number(progress?.minutes_studied) || 0) + (Number.isFinite(added) ? added : 0),
    last_studied: now,
  };
}