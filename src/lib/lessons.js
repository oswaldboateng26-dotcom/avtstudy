/**
 * Helpers for the Ascend lesson system.
 *
 * A topic's lessons live on the topic record, in learning order. A student's
 * progress is one LessonProgress row per lesson they have opened, so the
 * position in a topic survives sign-out and a different device.
 */
export function lessonList(topic) {
  return (topic?.lessons || []).filter((l) => l && l.key);
}

export function findLesson(topic, key) {
  return lessonList(topic).find((l) => l.key === key) || null;
}

export function nextLesson(topic, key) {
  const list = lessonList(topic);
  const index = list.findIndex((l) => l.key === key);
  if (index === -1) return null;
  return list[index + 1] || null;
}

export function rowFor(rows, key) {
  const matches = (rows || []).filter((r) => r.lesson_key === key);
  if (!matches.length) return null;
  // A lesson can only be completed once. If an earlier "in progress" row is still
  // present, the completed record is the one that describes the student's position.
  return matches.find((r) => r.status === "completed") || matches[0];
}

/** Completed lessons, total lessons and percentage for one topic. */
export function lessonCompletion(topic, rows) {
  const list = lessonList(topic);
  const done = list.filter((l) => rowFor(rows, l.key)?.status === "completed").length;
  return {
    done,
    total: list.length,
    percent: list.length ? Math.round((done / list.length) * 100) : 0,
  };
}

/** The lesson a student should open next: the first one they have not finished. */
export function continueLesson(topic, rows) {
  const list = lessonList(topic);
  if (!list.length) return null;
  return list.find((l) => rowFor(rows, l.key)?.status !== "completed") || list[list.length - 1];
}

/** Score percentage for a completed knowledge check. */
export function checkPercent(row) {
  if (!row || !row.check_total) return null;
  return Math.round((row.check_score / row.check_total) * 100);
}