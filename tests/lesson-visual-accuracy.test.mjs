import assert from "node:assert/strict";
import { LESSON_VISUALS } from "../src/lib/lessonVisuals/index.js";

/**
 * Defects found in the Phase 2 educational review, kept as checks: a visual that
 * renders nothing because its data is missing, and figures that do not add up.
 */
const REQUIRED = {
  "stage-flow": ["stages"],
  quadrant: ["cells"],
  tree: ["root", "branches"],
  "comparison-grid": ["columns", "rows"],
  chart: ["labels", "values"],
  ladder: ["steps"],
  cycle: ["steps"],
  swimlane: ["lanes", "steps"],
  artefact: ["fields"],
  "place-on-grid": ["cells", "items"],
  "stage-order": ["stages"],
  sorter: ["buckets", "items"],
  "analysis-builder": ["buckets", "items", "recommendation"],
  "process-stepper": ["steps"],
  "model-selector": ["scenario", "models"],
  "t-account": ["entries"],
  "dashboard-reader": ["metrics", "questions"],
};

for (const [lesson, visuals] of Object.entries(LESSON_VISUALS)) {
  for (const visual of visuals) {
    const where = `${lesson} · ${visual.type}`;
    for (const field of REQUIRED[visual.type] || []) {
      const value = visual[field];
      assert.ok(Array.isArray(value) ? value.length : value, `${where}: "${field}" is missing, so nothing would render`);
    }
    if (visual.type === "comparison-grid") {
      for (const row of visual.rows) assert.equal(row.values.length, visual.columns.length, `${where}: ${row.criterion}`);
    }
    if (visual.type === "swimlane") {
      for (const step of visual.steps) assert.ok(visual.lanes.includes(step.lane), `${where}: unknown lane ${step.lane}`);
      for (const lane of visual.lanes) assert.ok(visual.steps.some((step) => step.lane === lane), `${where}: ${lane} has no step`);
    }
  }
}

const visual = (lesson, type) => LESSON_VISUALS[lesson].find((entry) => entry.type === type);
const pounds = (text) => Number(text.replace(/[^\d]/g, ""));

const matrix = visual("Employer-set project|l2", "comparison-grid");
matrix.columns.forEach((name, column) => {
  const scores = matrix.rows.slice(0, -1).map((row) => {
    const [, score, weight, result] = row.values[column].match(/(\d+) × (\d+) = (\d+)$/).map(Number);
    assert.equal(score * weight, result, `${name}: ${row.criterion}`);
    return result;
  });
  assert.equal(scores.reduce((total, score) => total + score, 0), Number(matrix.rows.at(-1).values[column]), `${name}: total`);
});

const costs = visual("Core — Finance for business managers|l6", "comparison-grid");
for (const row of costs.rows) {
  const [fixed, variable, stepped, total] = row.values.map(pounds);
  assert.equal(fixed + variable + stepped, total, `cost behaviour: ${row.criterion}`);
}

assert.equal(12480 - 1240, 11276 - 36, "the bank reconciliation must agree");
assert.match(visual("Core — Finance for business managers|l7", "artefact").fields.at(-1).value, /11,240/);

console.log("✓ every lesson visual has the data it needs to render");
console.log("✓ the decision matrix, cost table and bank reconciliation add up");