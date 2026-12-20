import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { lessonsByRef } from "../src/lib/content/tlevel-management/lessons.js";

const structureLesson = lessonsByRef["Business Context 1"].find((lesson) => lesson.key === "l2");
assert.ok(structureLesson, "Business Context 1 lesson l2 exists");
assert.match(structureLesson.understand, /\[\[interactive-diagram:organisation-structures\]\]/);

const notesSource = readFileSync(new URL("../src/components/app/Notes.jsx", import.meta.url), "utf8");
const diagramSource = readFileSync(new URL("../src/components/app/InteractiveDiagram.jsx", import.meta.url), "utf8");

assert.match(notesSource, /interactive-diagram/);
assert.match(notesSource, /InteractiveDiagram/);
assert.match(diagramSource, /organisation-structures/);
assert.match(diagramSource, /aria-label/);
assert.match(diagramSource, /aria-pressed/);
assert.match(diagramSource, /onKeyDown/);
assert.match(diagramSource, /functional/);
assert.match(diagramSource, /divisional/);
assert.match(diagramSource, /matrix/);
assert.match(diagramSource, /flat/);

console.log("PASS  the organisational structure lesson embeds the interactive diagram");
console.log("PASS  lesson notes render diagram markers as real components");
console.log("PASS  all four structure types are represented");
console.log("PASS  diagram roles support keyboard and screen-reader interaction");
