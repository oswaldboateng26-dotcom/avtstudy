import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { LESSON_VISUALS, visualsForStep, visualTotals } from "../src/lib/lessonVisuals/index.js";
import { managementAndAdministration } from "../src/lib/content/tlevel-management/index.js";

/**
 * The Phase 2 wiring check.
 *
 * A visual is declared against a topic's specification reference and a lesson
 * key. If either is mistyped the visual simply never appears — no error, no
 * warning, an empty space where a diagram should be. These assertions make that
 * a failing test instead, and they check every declared visual against the real
 * course content rather than against a copy of the lesson list.
 */
const topics = managementAndAdministration.topics || [];
const lessonsByTopic = new Map(topics.map((topic) => [topic.ref, (topic.lessons || []).map((lesson) => lesson.key)]));

const componentSource = readFileSync(new URL("../src/components/app/LessonVisuals.jsx", import.meta.url), "utf8");
const primitiveBlock = componentSource.slice(componentSource.indexOf("const PRIMITIVES = {"), componentSource.indexOf("};", componentSource.indexOf("const PRIMITIVES = {")));
const PRIMITIVE_TYPES = new Set([...primitiveBlock.matchAll(/^\s+"?([a-z-]+)"?:/gm)].map((match) => match[1]));
// Registered lesson visuals are resolved through the diagram registry, not this map.
const REGISTERED = new Set(["organisation-structures", "budget-variance"]);

assert.ok(PRIMITIVE_TYPES.size >= 20, `expected every primitive to be wired, found ${PRIMITIVE_TYPES.size}`);

const STATIC_KEYS = ["title", "caption", "howToRead"];
// Interactive primitives explain themselves through the shell, which takes a
// title and an instruction rather than a figure caption.
const needsInstructions = new Set([
  "place-on-grid",
  "stage-order",
  "sorter",
  "analysis-builder",
  "process-stepper",
  "model-selector",
  "t-account",
  "dashboard-reader",
  "break-even",
  "variance",
  "cash-flow",
  "roi",
]);

let lessonCount = 0;
let visualCount = 0;
let interactiveCount = 0;
const covered = new Set();

for (const [key, visuals] of Object.entries(LESSON_VISUALS)) {
  const [topicRef, lessonKey] = key.split("|");
  assert.ok(lessonKey, `${key}: the key must be "topicRef|lessonKey"`);
  assert.ok(lessonsByTopic.has(topicRef), `${key}: "${topicRef}" is not a topic in the course content`);
  assert.ok(lessonsByTopic.get(topicRef).includes(lessonKey), `${key}: "${lessonKey}" is not a lesson in ${topicRef}`);
  assert.ok(Array.isArray(visuals) && visuals.length > 0, `${key}: must declare at least one visual`);

  covered.add(key);
  lessonCount += 1;

  const seen = new Set();
  for (const visual of visuals) {
    visualCount += 1;
    if (visual.interactive) interactiveCount += 1;
    assert.ok(visual.type, `${key}: every visual names a type`);
    assert.ok(
      PRIMITIVE_TYPES.has(visual.type) || REGISTERED.has(visual.type),
      `${key}: "${visual.type}" is not a primitive the lesson player can render`,
    );
    const identity = `${visual.type}: ${visual.title}`;
    assert.ok(!seen.has(identity), `${key}: "${identity}" is declared twice, so it would render twice`);
    seen.add(identity);
    for (const field of STATIC_KEYS) {
      if (needsInstructions.has(visual.type)) continue;
      const value = String(visual[field] || "");
      // A title can be short ("SWOT"); the caption and how-to-read carry the explanation.
      const minimum = field === "title" ? 2 : 10;
      assert.ok(value.length > minimum, `${key}: ${visual.type} needs a ${field} that explains it`);
    }
    if (needsInstructions.has(visual.type)) {
      assert.ok(visual.instructions, `${key}: ${visual.type} needs instructions telling the student what to do`);
      assert.ok(visual.title, `${key}: ${visual.type} needs a title`);
    }
    if (visual.step) assert.ok(["understand", "example"].includes(visual.step), `${key}: unknown step "${visual.step}"`);
  }
}

// Every lesson in the course is reachable through visualsForStep, which is what
// the lesson player actually calls.
for (const [topicRef, lessonKeys] of lessonsByTopic) {
  for (const lessonKey of lessonKeys) {
    const list = visualsForStep(topicRef, lessonKey, "understand").length + visualsForStep(topicRef, lessonKey, "example").length;
    const declared = LESSON_VISUALS[`${topicRef}|${lessonKey}`]?.length || 0;
    assert.equal(list, declared, `${topicRef} ${lessonKey}: visualsForStep must return every declared visual`);
  }
}

const totals = visualTotals();
assert.equal(totals.lessons, lessonCount);
assert.equal(totals.visuals, visualCount);

const allLessons = topics.reduce((total, topic) => total + (topic.lessons || []).length, 0);
const missing = [];
for (const [topicRef, lessonKeys] of lessonsByTopic) {
  for (const lessonKey of lessonKeys) if (!covered.has(`${topicRef}|${lessonKey}`)) missing.push(`${topicRef} ${lessonKey}`);
}

console.log(`PASS  ${lessonCount} of ${allLessons} lessons carry visuals: ${visualCount} visuals (${interactiveCount} interactive, ${visualCount - interactiveCount} static)`);
console.log(`PASS  every declared visual names a topic and lesson that exist in the course content`);
console.log(`PASS  every visual type is wired to a primitive, with a caption and how-to-read`);
if (missing.length) console.log(`PENDING ${missing.length} lessons: ${missing.join(" · ")}`);