/**
 * The visual library itself: catalogue, components on disk, registry wiring, and
 * every diagram marker in the Management and Administration course.
 *
 * The last check is the important one. A lesson marker naming a visual nothing
 * can render used to produce a silent gap; this test fails the build instead, so
 * a mistyped marker cannot reach a student.
 */
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import {
  PRIMITIVES,
  REGISTERED_DIAGRAMS,
  extractDiagramTypes,
  isRegistered,
  unknownDiagramTypes,
} from "@/lib/diagramCatalog.js";
import { INTERACTIVE_SAMPLES, STATIC_SAMPLES } from "@/lib/diagramSamples.js";

const root = fileURLToPath(new URL("../", import.meta.url));
const read = (path) => readFileSync(`${root}${path}`, "utf8");

const pascal = (name) =>
  name
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");

// --- Marker parsing -------------------------------------------------------

assert.deepEqual(extractDiagramTypes("before [[interactive-diagram:stage-flow]] after"), ["stage-flow"]);
assert.deepEqual(extractDiagramTypes("no markers here"), []);
assert.deepEqual(extractDiagramTypes(null), []);
assert.deepEqual(extractDiagramTypes("[[interactive-diagram:organisation-structures]] [[interactive-diagram:budget-variance]]"), [
  "organisation-structures",
  "budget-variance",
]);
assert.deepEqual(unknownDiagramTypes("[[interactive-diagram:stage-flo]]"), ["stage-flo"]);
assert.deepEqual(unknownDiagramTypes("[[interactive-diagram:organisation-structures]]"), []);
assert.equal(isRegistered("budget-variance"), true);
assert.equal(isRegistered("not-a-real-diagram"), false);

// --- Catalogue integrity --------------------------------------------------

const primitiveNames = PRIMITIVES.map((primitive) => primitive.name);
assert.equal(new Set(primitiveNames).size, primitiveNames.length, "primitive names must be unique");
assert.ok(PRIMITIVES.filter((primitive) => primitive.kind === "static").length >= 9, "nine static primitives");
assert.ok(PRIMITIVES.filter((primitive) => primitive.kind === "interactive").length >= 9, "nine interactive primitives");

const registeredNames = REGISTERED_DIAGRAMS.map((entry) => entry.name);
assert.equal(new Set(registeredNames).size, registeredNames.length, "registered names must be unique");
for (const name of registeredNames) {
  assert.match(name, /^[a-z0-9]+(-[a-z0-9]+)*$/, `${name} must be a marker-safe kebab-case name`);
}

// --- Every primitive has a component on disk ------------------------------

for (const primitive of PRIMITIVES) {
  const directory = primitive.kind === "static" ? "src/components/diagrams/" : "src/components/diagrams/interactive/";
  const path = `${directory}${pascal(primitive.name)}.jsx`;
  assert.ok(existsSync(`${root}${path}`), `missing component file: ${path}`);
}

for (const lab of ["BreakEvenLab", "VarianceLab", "CashFlowLab", "RoiLab"]) {
  assert.ok(existsSync(`${root}src/components/diagrams/interactive/labs/${lab}.jsx`), `missing lab: ${lab}`);
}

// --- Every static primitive has gallery sample data -----------------------

for (const primitive of PRIMITIVES.filter((entry) => entry.kind === "static")) {
  assert.ok(STATIC_SAMPLES[primitive.name], `no gallery sample for static primitive ${primitive.name}`);
}

// Every interactive primitive except the shared shell and the calculator shell
// is exercised by a sample of its own.
for (const primitive of PRIMITIVES.filter((entry) => entry.kind === "interactive")) {
  if (primitive.name === "interactive-shell" || primitive.name === "calculator") continue;
  assert.ok(INTERACTIVE_SAMPLES[primitive.name], `no gallery sample for interactive primitive ${primitive.name}`);
}

// --- Registry wiring ------------------------------------------------------

const registrySource = read("src/components/diagrams/registry.jsx");
for (const name of registeredNames) {
  assert.ok(registrySource.includes(`"${name}"`), `registry does not wire the catalogued visual ${name}`);
}

// --- The renderer never silently drops a diagram --------------------------

const rendererSource = read("src/components/app/InteractiveDiagram.jsx");
assert.ok(rendererSource.includes("resolveDiagram"), "renderer must resolve through the registry");
assert.ok(rendererSource.includes("MissingDiagram"), "renderer must show a visible note for an unknown type");
assert.ok(!/return null/.test(rendererSource), "renderer must never return null for an unknown diagram");

// --- Every diagram marker in the course resolves --------------------------

const contentDir = `${root}src/lib/content/tlevel-management`;
const contentFiles = readdirSync(contentDir).filter((file) => file.endsWith(".js"));
assert.ok(contentFiles.length > 10, "expected the Management and Administration content files");

const markers = [];
const unknown = [];
for (const file of contentFiles) {
  const source = readFileSync(`${contentDir}/${file}`, "utf8");
  markers.push(...extractDiagramTypes(source));
  for (const type of unknownDiagramTypes(source)) unknown.push(`${file}: ${type}`);
}

assert.deepEqual(unknown, [], `lesson content references diagrams that cannot render: ${unknown.join(", ")}`);
for (const type of markers) {
  assert.ok(isRegistered(type), `content uses ${type}, which is not in the registered catalogue`);
}

console.log(`diagram-library: ${contentFiles.length} content files scanned, ${markers.length} diagram markers, all resolved`);