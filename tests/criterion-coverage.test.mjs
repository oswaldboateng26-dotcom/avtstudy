import assert from "node:assert/strict";
import {
  STATUS,
  criterionStatus,
  coverageSummary,
  validateStagedRows,
} from "../src/lib/criterionCoverage.js";

let failed = 0;
const check = (name, fn) => {
  try {
    fn();
    console.log(`PASS  ${name}`);
  } catch (error) {
    failed += 1;
    console.log(`FAIL  ${name}\n      ${error.message}`);
  }
};

console.log("— criterion coverage aggregate —");

const criterion = {
  ref: "1.2",
  section: 1,
  section_name: "Business Context",
  title: "Structure of organisations",
  range: ["functional", "divisional", "matrix", "flat", "span of control"],
  spec_version: "v1.5",
  requirement_type: "core_criterion",
};

const row = (over = {}) => ({
  criterion_ref: "1.2",
  topic_ref: "Business Context 1",
  topic_id: "t1",
  topic_title: "Organisational types, purposes and cultures",
  lesson_key: "l1",
  lesson_title: "Purpose and ownership",
  qualification_scope: "core",
  content_origin: "official",
  evidence_section: "understand",
  evidence: "Teaches functional and divisional structures",
  activity: "check",
  range_covered: [],
  range_missing: [],
  spec_version: "v1.5",
  last_verified: "2026-12-18",
  ...over,
});

const statusOf = (rows) => criterionStatus(criterion, rows).status;

check("example 1: a criterion split across two verified lessons is complete", () => {
  const rows = [
    row({ lesson_key: "l1", range_covered: ["functional", "divisional", "matrix"] }),
    row({ lesson_key: "l2", range_covered: ["flat", "span of control"] }),
  ];
  const result = criterionStatus(criterion, rows);
  assert.equal(result.status, STATUS.COMPLETE);
  assert.equal(result.missing.length, 0);
  assert.equal(result.locations.length, 2);
});

check("example 2: an outstanding range requirement keeps the criterion partial", () => {
  const result = criterionStatus(criterion, [
    row({ range_covered: ["functional", "divisional", "matrix"], range_missing: ["flat", "span of control"] }),
  ]);
  assert.equal(result.status, STATUS.PARTIAL);
  assert.deepEqual(result.missing, ["flat", "span of control"]);
});

check("example 3: no rows at all is missing, with no invented ids", () => {
  const result = criterionStatus(criterion, []);
  assert.equal(result.status, STATUS.MISSING);
  assert.equal(result.locations.length, 0);
});

check("example 4: specialism-only teaching leaves the core criterion missing", () => {
  const result = criterionStatus(criterion, [
    row({
      qualification_scope: "specialism",
      topic_ref: "TL 1.1",
      range_covered: ["functional", "divisional", "matrix", "flat", "span of control"],
    }),
  ]);
  assert.equal(result.status, STATUS.MISSING);
  assert.equal(result.locations[0].contributes, false);
});

check("example 5: enrichment alone never counts towards core coverage", () => {
  const result = criterionStatus(criterion, [
    row({
      content_origin: "enrichment",
      range_covered: ["functional", "divisional", "matrix", "flat", "span of control"],
    }),
  ]);
  assert.equal(result.status, STATUS.MISSING);
});

check("example 6: two rows for one location that disagree are inconsistent", () => {
  const result = criterionStatus(criterion, [
    row({ lesson_key: "l1", range_covered: ["functional"] }),
    row({ lesson_key: "l1", range_covered: ["divisional"] }),
  ]);
  assert.equal(result.status, STATUS.INCONSISTENT);
});

check("example 7: an unverified row cannot complete a criterion", () => {
  const result = criterionStatus(criterion, [
    row({ range_covered: criterion.range, last_verified: "" }),
  ]);
  assert.equal(result.status, STATUS.PARTIAL);
});

check("the correction: two partial rows never add up to complete", () => {
  const rows = [
    row({ lesson_key: "l1", range_covered: ["functional", "divisional"], range_missing: ["matrix", "flat", "span of control"] }),
    row({ lesson_key: "l2", range_covered: ["matrix", "flat", "span of control"], range_missing: ["functional", "divisional"] }),
  ];
  const result = criterionStatus(criterion, rows);
  // The union covers the whole range, but no single location is complete.
  assert.equal(result.covered.length, criterion.range.length);
  assert.equal(result.status, STATUS.PARTIAL);
  assert.ok(result.reasons.some((reason) => reason.includes("no single location is complete")));
});

check("the correction: unverified rows never add up to complete", () => {
  const rows = [
    row({ lesson_key: "l1", range_covered: ["functional", "divisional"], last_verified: "" }),
    row({ lesson_key: "l2", range_covered: ["matrix", "flat", "span of control"], last_verified: "" }),
  ];
  assert.equal(statusOf(rows), STATUS.PARTIAL);
});

check("a row with no learner activity cannot be complete", () => {
  assert.equal(statusOf([row({ range_covered: criterion.range, activity: "none" })]), STATUS.PARTIAL);
});

check("a row with no specific evidence cannot be complete", () => {
  assert.equal(statusOf([row({ range_covered: criterion.range, evidence: "" })]), STATUS.PARTIAL);
});

check("a stale specification version cannot be complete", () => {
  assert.equal(statusOf([row({ range_covered: criterion.range, spec_version: "v1.4" })]), STATUS.PARTIAL);
});

check("an unknown range entry makes the criterion inconsistent", () => {
  const result = criterionStatus(criterion, [row({ range_covered: [...criterion.range, "network structure"] })]);
  assert.equal(result.status, STATUS.INCONSISTENT);
  assert.ok(result.reasons.some((reason) => reason.includes("unknown range entry")));
});

check("a criterion with no canonical range cannot be complete", () => {
  const result = criterionStatus({ ...criterion, range: [] }, [row({ range_covered: ["functional"] })]);
  assert.equal(result.status, STATUS.INCONSISTENT);
});

check("status is independent of row order", () => {
  const rows = [
    row({ lesson_key: "l1", range_covered: ["functional", "divisional", "matrix"] }),
    row({ lesson_key: "l2", range_covered: ["flat", "span of control"] }),
    row({ lesson_key: "l3", qualification_scope: "specialism", range_covered: ["flat"] }),
  ];
  const forward = JSON.stringify(criterionStatus(criterion, rows));
  const backward = JSON.stringify(criterionStatus(criterion, [...rows].reverse()));
  assert.equal(forward, backward);
});

check("summary counts core and specialism separately, with section totals", () => {
  const outcome = { ...criterion, ref: "PO 1.1", requirement_type: "performance_outcome", section: null };
  const summary = coverageSummary(
    [criterion, outcome],
    [row({ range_covered: criterion.range })],
  );
  assert.equal(summary.core.total, 1);
  assert.equal(summary.core.complete, 1);
  assert.equal(summary.specialism.total, 1);
  assert.equal(summary.specialism.missing, 1);
  assert.equal(summary.bySection[0].section, 1);
  assert.equal(summary.bySection[0].complete, 1);
});

console.log("— staged dataset validation —");

const criteriaByRef = { "1.2": criterion };

check("a valid staged set passes", () => {
  const result = validateStagedRows([row({ range_covered: criterion.range })], criteriaByRef);
  assert.equal(result.ok, true);
});

check("an unknown criterion is rejected", () => {
  const result = validateStagedRows([row({ criterion_ref: "9.9", range_covered: ["x"] })], criteriaByRef);
  assert.equal(result.ok, false);
  assert.ok(result.problems.some((p) => p.includes("unknown criterion")));
});

check("a specification version mismatch is rejected", () => {
  const result = validateStagedRows([row({ range_covered: ["functional"], spec_version: "v1.4" })], criteriaByRef);
  assert.equal(result.ok, false);
  assert.ok(result.problems.some((p) => p.includes("version mismatch")));
});

check("an unknown range entry is rejected", () => {
  const result = validateStagedRows([row({ range_covered: ["network structure"] })], criteriaByRef);
  assert.equal(result.ok, false);
  assert.ok(result.problems.some((p) => p.includes("unknown range entry")));
});

check("contradictory duplicate rows are rejected", () => {
  const result = validateStagedRows(
    [row({ range_covered: ["functional"] }), row({ range_covered: ["divisional"] })],
    criteriaByRef,
  );
  assert.equal(result.ok, false);
  assert.ok(result.problems.some((p) => p.includes("disagree")));
});

check("an official row claiming no range is rejected", () => {
  const result = validateStagedRows([row({ range_covered: [] })], criteriaByRef);
  assert.equal(result.ok, false);
  assert.ok(result.problems.some((p) => p.includes("no range claimed")));
});

console.log(failed === 0 ? "\nAll coverage checks passed." : `\n${failed} coverage check(s) failed.`);
if (failed > 0) process.exit(1);