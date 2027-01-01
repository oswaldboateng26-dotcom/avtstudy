import assert from "node:assert/strict";
import { COMPARISON_KEYS, EXPLORER_KEYS, SPAN_RANGE, STRUCTURES, spanReading } from "../src/lib/organisationStructures.js";

/**
 * Geometry and content checks for the structure explorer.
 *
 * The chart is an SVG with hand-placed coordinates, so a node can silently fall
 * outside the viewBox or overlap its neighbour. These checks make that a test
 * failure rather than something a student discovers. They also keep the tall
 * structure honest: its extra height must actually be declared.
 */
const NODE_W = 126;
const NODE_H = 58;
const CHART_W = 640;

assert.deepEqual([...EXPLORER_KEYS].sort(), Object.keys(STRUCTURES).sort(), "every structure is reachable from the explorer");

for (const [key, structure] of Object.entries(STRUCTURES)) {
  const ids = new Set(structure.nodes.map((node) => node.id));

  for (const [from, to] of structure.links) {
    assert.ok(ids.has(from) && ids.has(to), `${key}: link ${from}->${to} names real roles`);
  }

  for (const node of structure.nodes) {
    assert.ok(node.x - NODE_W / 2 >= 0 && node.x + NODE_W / 2 <= CHART_W, `${key}: ${node.id} is inside the chart width`);
    assert.ok(node.y - NODE_H / 2 >= 0 && node.y + NODE_H / 2 <= structure.height, `${key}: ${node.id} is inside the chart height`);
    assert.ok(node.title.length <= 18, `${key}: ${node.id} title fits its box`);
    assert.ok(node.subtitle.length <= 24, `${key}: ${node.id} subtitle fits its box`);
    assert.ok(node.detail.length > 40, `${key}: ${node.id} explains the role`);
  }

  for (let i = 0; i < structure.nodes.length; i += 1) {
    for (let j = i + 1; j < structure.nodes.length; j += 1) {
      const a = structure.nodes[i];
      const b = structure.nodes[j];
      const apart = Math.abs(a.x - b.x) >= NODE_W || Math.abs(a.y - b.y) >= NODE_H;
      assert.ok(apart, `${key}: ${a.id} and ${b.id} do not overlap`);
    }
  }

  for (const field of ["layers", "span", "speed", "risk"]) {
    assert.ok(structure.comparison[field], `${key}: comparison states ${field}`);
  }
  assert.ok(COMPARISON_KEYS.includes(key), `${key} appears in the comparison table`);
}

// A tall structure must be taller than the rest, or its bottom row is clipped.
const tallest = Math.max(...Object.values(STRUCTURES).map((structure) => structure.height));
assert.equal(STRUCTURES.hierarchical.height, tallest, "the hierarchical structure is the tallest chart");
assert.ok(
  Object.entries(STRUCTURES).every(([key, structure]) => key === "hierarchical" || structure.height < tallest),
  "every other structure uses the shorter chart",
);

// Span of control: the three bands the student is taught, and a clamped range.
assert.equal(spanReading(SPAN_RANGE.min).band, "Narrow");
assert.equal(spanReading(SPAN_RANGE.defaultValue).band, "Balanced");
assert.equal(spanReading(SPAN_RANGE.max).band, "Wide");
assert.equal(spanReading(99).count, SPAN_RANGE.max, "a span above the range is clamped");
assert.equal(spanReading(1).count, SPAN_RANGE.min, "a span below the range is clamped");
assert.equal(spanReading(0).count, SPAN_RANGE.defaultValue, "a missing value falls back to the default span");
assert.ok(spanReading(3).cost.includes("trade-off"), "a narrow span states its trade-off");
assert.ok(spanReading(9).cost.includes("risk"), "a wide span states its risk");

console.log("PASS  every structure fits its chart with no overlapping or overlong roles");
console.log("PASS  the tall structure declares the extra height it needs");
console.log("PASS  span of control reads narrow, balanced and wide across its range");