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
assert.match(explorerSource, /aria-label/);
assert.match(explorerSource, /aria-pressed/);
assert.match(explorerSource, /onKeyDown/);
assert.match(explorerSource, /functional/);
assert.match(explorerSource, /divisional/);
assert.match(explorerSource, /matrix/);
assert.match(explorerSource, /flat/);

console.log("PASS  the organisational structure lesson embeds the interactive diagram");
console.log("PASS  lesson notes render diagram markers as real components");
console.log("PASS  all four structure types are represented");
console.log("PASS  diagram roles support keyboard and screen-reader interaction");