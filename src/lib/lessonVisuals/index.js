import { businessVisuals } from "./business.js";
import { projectVisuals } from "./project.js";
import { peopleVisuals } from "./people.js";
import { qualityVisuals } from "./quality.js";
import { financeVisuals } from "./finance.js";
import { specialismVisuals } from "./specialism.js";

/**
 * Which visual appears in which lesson.
 *
 * Lessons are stored on the topic record, so a visual is not written into the
 * stored teaching text: it is declared here, keyed by the topic's specification
 * reference and the lesson key, and the lesson player renders it beside the
 * teaching for that step. That keeps the stored lesson text, its knowledge
 * checks, its practise activities and every student's progress exactly as they
 * are, and it means adding a visual never risks rewriting a lesson.
 *
 * A visual names a primitive from the reusable library plus its own teaching
 * data, so the same `stage-flow` serves Lewin, Kotter, ADKAR and the record
 * lifecycle without four components.
 */
const ALL = {
  ...businessVisuals,
  ...projectVisuals,
  ...peopleVisuals,
  ...qualityVisuals,
  ...financeVisuals,
  ...specialismVisuals,
};

export const LESSON_VISUALS = ALL;

const key = (topicRef, lessonKey) => `${topicRef}|${lessonKey}`;

/**
 * The visuals for one lesson, in the order they should appear. `step` is
 * "understand" unless a visual belongs beside the worked example.
 */
export function visualsFor(topicRef, lessonKey) {
  return ALL[key(topicRef, lessonKey)] || [];
}

export function visualsForStep(topicRef, lessonKey, step) {
  return visualsFor(topicRef, lessonKey).filter((visual) => (visual.step || "understand") === step);
}

/** Every lesson that currently carries at least one visual. */
export function coveredLessons() {
  return Object.keys(ALL);
}

/** Counts for the internal review page and the completion report. */
export function visualTotals() {
  const entries = Object.entries(ALL);
  const visuals = entries.flatMap(([, list]) => list);
  const interactive = visuals.filter((visual) => visual.interactive).length;
  return { lessons: entries.length, visuals: visuals.length, interactive, static: visuals.length - interactive };
}