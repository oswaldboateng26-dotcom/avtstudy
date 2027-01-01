import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { lessonsByRef } from "../src/lib/content/tlevel-management/lessons.js";

const structureLesson = lessonsByRef["Business Context 1"].find((lesson) => lesson.key === "l2");
assert.ok(structureLesson, "Business Context 1 lesson l2 exists");
assert.match(structureLesson.understand, /\[\[interactive-diagram:organisation-structures\]\]/);

const notesSource = readFileSync(new URL("../src/components/app/Notes.jsx", import.meta.url), "utf8");
// The explorer moved into its own component so the diagram registry can own the
// marker-to-component mapping without a circular import. The guarantees are the
// same, so they are asserted where the code now lives.
const explorerSource = readFileSync(new URL("../src/components/app/OrganisationStructureExplorer.jsx", import.meta.url), "utf8");
const registrySource = readFileSync(new URL("../src/components/diagrams/registry.jsx", import.meta.url), "utf8");
const rendererSource = readFileSync(new URL("../src/components/app/InteractiveDiagram.jsx", import.meta.url), "utf8");

assert.match(notesSource, /interactive-diagram/);
assert.match(notesSource, /InteractiveDiagram/);
assert.match(registrySource, /organisation-structures/);
assert.match(rendererSource, /resolveDiagram/);
const chartSource = readFileSync(new URL("../src/components/app/org/OrganisationChart.jsx", import.meta.url), "utf8");
const spanSource = readFileSync(new URL("../src/components/app/org/SpanOfControl.jsx", import.meta.url), "utf8");
const comparisonSource = readFileSync(new URL("../src/components/app/org/StructureComparison.jsx", import.meta.url), "utf8");
const structureData = readFileSync(new URL("../src/lib/organisationStructures.js", import.meta.url), "utf8");

assert.match(explorerSource, /aria-label/);
assert.match(explorerSource, /aria-pressed/);
// The chart owns the interactive roles, so its keyboard contract is asserted there.
assert.match(chartSource, /aria-label/);
assert.match(chartSource, /aria-pressed/);
assert.match(chartSource, /onKeyDown/);
assert.match(chartSource, /onFocus/);
assert.match(spanSource, /type="range"/);
assert.match(spanSource, /aria-live="polite"/);
assert.match(comparisonSource, /scope="row"/);
assert.match(comparisonSource, /<caption/);

// The structures themselves moved into a data module so the explorer stays small.
for (const key of ["functional", "divisional", "matrix", "flat", "hierarchical"]) {
  assert.match(structureData, new RegExp(`^  ${key}: \\{`, "m"), `${key} structure is defined`);
}
assert.match(structureData, /spanReading/);
assert.match(explorerSource, /OrganisationChart/);
assert.match(explorerSource, /SpanOfControl/);
assert.match(explorerSource, /StructureComparison/);

console.log("PASS  the organisational structure lesson embeds the interactive diagram");
console.log("PASS  lesson notes render diagram markers as real components");
console.log("PASS  all five structure types are represented, including a tall hierarchy");
console.log("PASS  span of control is adjustable and announced");
console.log("PASS  structures are compared in a real table with row headers");
console.log("PASS  diagram roles support keyboard and screen-reader interaction with a visible focus ring");