import assert from "node:assert/strict";
import {
  STATUS,
  criterionStatus,
  coverageSummary,
  coverageTargets,
  validateCriteria,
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
  has_explicit_range: true,
  range: ["functional", "divisional", "matrix", "flat", "span of control"],
  learning_requirements: ["The impact of organisation size upon business activities."],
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
  assert.ok(result.reasons.some((reason) => reason.includes("unknown coverage entry")));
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
  assert.ok(result.problems.some((p) => p.includes("unknown coverage entry")));
});

check("contradictory duplicate rows are rejected", () => {
  const result = validateStagedRows(
    [row({ range_covered: ["functional"] }), row({ range_covered: ["divisional"] })],
    criteriaByRef,
  );
  assert.equal(result.ok, false);
  assert.ok(result.problems.some((p) => p.includes("disagree")));
});

check("an official row claiming no coverage is rejected", () => {
  const result = validateStagedRows([row({ range_covered: [] })], criteriaByRef);
  assert.equal(result.ok, false);
  assert.ok(result.problems.some((p) => p.includes("no coverage claimed")));
});

check("a row that leaves a target unaccounted for is rejected", () => {
  const result = validateStagedRows([row({ range_covered: ["functional"] })], criteriaByRef);
  assert.equal(result.ok, false);
  assert.ok(result.problems.some((p) => p.includes("unaccounted")));
});

check("an entry cannot be both covered and missing", () => {
  const result = validateStagedRows(
    [row({ range_covered: criterion.range, range_missing: ["functional"] })],
    criteriaByRef,
  );
  assert.equal(result.ok, false);
  assert.ok(result.problems.some((p) => p.includes("both covered and missing")));
});

console.log("— criteria without an explicit Range (3.3, 5.1) —");

// 3.3 prints no Range statement. Its learning requirements are the coverage
// target set instead, and are transcribed verbatim like a Range would be.
const noRangeCriterion = {
  ref: "3.3",
  section: 3,
  section_name: "Quality and Compliance",
  title: "The role of regulatory bodies and inspections.",
  has_explicit_range: false,
  learning_requirements: [
    "That each industry has different regulatory bodies and associated inspections, audits and reviews.",
    "The importance of organisations ensuring they are compliant with the relevant regulatory authority.",
    "The powers that regulatory authorities have in terms of issuing prohibition notices, closure, and suspension.",
    "The purpose and frequency of inspections, and the preparation an organisation needs to make.",
    "The impacts and risks of being regulatory non-compliant to an organisation.",
  ],
  spec_version: "v1.5",
  requirement_type: "core_criterion",
};

const noRangeByRef = { "3.3": noRangeCriterion };

const nr = (over = {}) =>
  row({
    criterion_ref: "3.3",
    topic_ref: "Quality Compliance 2",
    lesson_key: "l1",
    evidence: "Teaches which body regulates which sector, and what powers it holds",
    range_covered: [],
    range_missing: [],
    ...over,
  });

check("a no-Range criterion measures coverage against its learning requirements", () => {
  assert.deepEqual(coverageTargets(noRangeCriterion), noRangeCriterion.learning_requirements);
  assert.deepEqual(coverageTargets(criterion), criterion.range);
});

check("a no-Range criterion with no rows is missing", () => {
  assert.equal(criterionStatus(noRangeCriterion, []).status, STATUS.MISSING);
});

check("a no-Range criterion is complete when one location names every requirement", () => {
  const result = criterionStatus(noRangeCriterion, [
    nr({ range_covered: noRangeCriterion.learning_requirements }),
  ]);
  assert.equal(result.status, STATUS.COMPLETE);
  assert.equal(result.missing.length, 0);
});

check("one generic evidence item does not cover requirements it does not name", () => {
  const result = criterionStatus(noRangeCriterion, [nr()]);
  assert.equal(result.status, STATUS.PARTIAL);
  assert.equal(result.missing.length, noRangeCriterion.learning_requirements.length);
  assert.ok(result.locations[0].shortfalls.includes("no coverage claimed"));
});

check("two locations that together cover everything are still partial", () => {
  const req = noRangeCriterion.learning_requirements;
  const result = criterionStatus(noRangeCriterion, [
    nr({ lesson_key: "l1", range_covered: req.slice(0, 3), range_missing: req.slice(3) }),
    nr({ lesson_key: "l2", range_covered: req.slice(3), range_missing: req.slice(0, 3) }),
  ]);
  assert.equal(result.covered.length, req.length);
  assert.equal(result.status, STATUS.PARTIAL);
  assert.ok(result.reasons.some((r) => r.includes("no single location is complete")));
});

check("an unofficial learning-requirement entry makes the criterion inconsistent", () => {
  const result = criterionStatus(noRangeCriterion, [nr({ range_covered: ["Regulatory bodies"] })]);
  assert.equal(result.status, STATUS.INCONSISTENT);
  assert.ok(result.reasons.some((r) => r.includes("unknown coverage entry")));
});

check("a Range-style entry cannot be claimed on a no-Range criterion", () => {
  const result = criterionStatus(noRangeCriterion, [nr({ range_covered: criterion.range })]);
  assert.equal(result.status, STATUS.INCONSISTENT);
});

check("every safeguard still applies to a no-Range criterion", () => {
  const all = noRangeCriterion.learning_requirements;
  assert.equal(criterionStatus(noRangeCriterion, [nr({ range_covered: all, activity: "none" })]).status, STATUS.PARTIAL);
  assert.equal(criterionStatus(noRangeCriterion, [nr({ range_covered: all, evidence: "" })]).status, STATUS.PARTIAL);
  assert.equal(criterionStatus(noRangeCriterion, [nr({ range_covered: all, last_verified: "" })]).status, STATUS.PARTIAL);
  assert.equal(criterionStatus(noRangeCriterion, [nr({ range_covered: all, spec_version: "v1.4" })]).status, STATUS.PARTIAL);
});

check("enrichment alone never covers a no-Range criterion", () => {
  const result = criterionStatus(noRangeCriterion, [
    nr({ content_origin: "enrichment", range_covered: noRangeCriterion.learning_requirements }),
  ]);
  assert.equal(result.status, STATUS.MISSING);
});

check("a no-Range criterion that carries a range property is inconsistent", () => {
  const result = criterionStatus({ ...noRangeCriterion, range: [] }, [
    nr({ range_covered: noRangeCriterion.learning_requirements }),
  ]);
  assert.equal(result.status, STATUS.INCONSISTENT);
  assert.ok(result.reasons.some((r) => r.includes("range property is present")));
});

check("a no-Range criterion with no learning requirements cannot be complete", () => {
  const result = criterionStatus({ ...noRangeCriterion, learning_requirements: [] }, []);
  assert.equal(result.status, STATUS.INCONSISTENT);
  assert.ok(result.reasons.some((r) => r.includes("no learning requirements")));
});

check("an absent range and an explicit empty range are reported differently", () => {
  const absent = criterionStatus({ ...criterion, range: undefined }, [row({ range_covered: ["functional"] })]);
  const empty = criterionStatus({ ...criterion, range: [] }, [row({ range_covered: ["functional"] })]);
  assert.equal(absent.status, STATUS.INCONSISTENT);
  assert.equal(empty.status, STATUS.INCONSISTENT);
  assert.notDeepEqual(absent.reasons, empty.reasons);
  assert.ok(absent.reasons.some((r) => r.includes("not transcribed")));
  assert.ok(empty.reasons.some((r) => r.includes("empty")));
});

check("a valid no-Range row passes staging", () => {
  const result = validateStagedRows(
    [nr({ range_covered: noRangeCriterion.learning_requirements })],
    noRangeByRef,
  );
  assert.equal(result.ok, true);
});

check("a no-Range row naming an unofficial requirement is rejected", () => {
  const result = validateStagedRows([nr({ range_covered: ["Regulatory bodies"] })], noRangeByRef);
  assert.equal(result.ok, false);
  assert.ok(result.problems.some((p) => p.includes("unknown coverage entry")));
});

check("a no-Range row that ignores a requirement is rejected", () => {
  const req = noRangeCriterion.learning_requirements;
  const result = validateStagedRows([nr({ range_covered: req.slice(0, 2), range_missing: [] })], noRangeByRef);
  assert.equal(result.ok, false);
  assert.ok(result.problems.some((p) => p.includes("unaccounted")));
});

console.log("— the 38-criterion manifest —");

const SECTIONS = {
  1: "Business Context",
  2: "People",
  3: "Quality and Compliance",
  4: "Finance",
  5: "Policies and Procedures",
  6: "Project and Change Management",
  7: "Business Behaviours",
};

const NO_RANGE_REFS = ["3.3", "5.1"];

// Official references, sections and titles, in printed order. This fixture is
// structural: it proves the validation gate, not the verbatim transcription,
// which stays out of the test suite and out of the manifest until seeding is
// approved.
const CORE_REFS = [
  ["1.1", 1, "Types of organisations and the environments in which they operate."],
  ["1.2", 1, "How size, purpose and sector have an impact on organisations."],
  ["1.3", 1, "The economic, social, and environmental impacts of organisations."],
  ["1.4", 1, "Legal entity types that organisations can form."],
  ["1.5", 1, "Organisational objectives and strategies for achieving them."],
  ["1.6", 1, "The different forms of governance that operate in organisations."],
  ["1.7", 1, "The main legislative and regulatory frameworks that apply to organisations."],
  ["1.8", 1, "Different types of internal and external stakeholders and customers."],
  ["1.9", 1, "Impacts of current and emerging digital technologies."],
  ["1.10", 1, "Organisational culture and values."],
  ["1.11", 1, "The different methods and channels through which organisations communicate."],
  ["2.1", 2, "The legislation which governs the employee lifecycle."],
  ["2.2", 2, "The ways in which organisations ensure they have the right people to meet their business aims."],
  ["2.3", 2, "The value and benefits of an equal, diverse, and inclusive workforce to an organisation."],
  ["2.4", 2, "The importance and impact of employee well-being and resilience in organisations."],
  ["2.5", 2, "Different approaches to the way people are managed."],
  ["2.6", 2, "Approaches used by organisations to ensure that individuals develop the skills they need."],
  ["2.7", 2, "Team working and methods of working as part of a team."],
  ["3.1", 3, "The importance of maintaining and improving quality in organisations."],
  ["3.2", 3, "How quality is measured in different sectors through quality standards."],
  ["3.3", 3, "The role of regulatory bodies and inspections."],
  ["4.1", 4, "Common terms used in financial reporting."],
  ["4.2", 4, "The role and purpose of financial reporting."],
  ["4.3", 4, "Sources of finance for different types of organisations."],
  ["4.4", 4, "Different forms of expenditure."],
  ["4.5", 4, "How revenue and expenditure are tracked and controlled."],
  ["5.1", 5, "How organisations develop policies and procedures and why."],
  ["5.2", 5, "Establishing and Monitoring Key Performance Indicators (KPIs)."],
  ["6.1", 6, "Drivers of organisational change."],
  ["6.2", 6, "Reasons why organisations need to make continuous improvements and innovations."],
  ["6.3", 6, "Common change management theories and models."],
  ["6.4", 6, "Project management methodologies and approaches."],
  ["6.5", 6, "Project management tools and approaches."],
  ["6.6", 6, "How to support and improve projects through research, evidence, and evaluation."],
  ["7.1", 7, "The importance of good communication and adapting social communication styles."],
  ["7.2", 7, "The importance of self-management approaches."],
  ["7.3", 7, "The importance of individuals adapting their behaviour to the expectations and policies of the organisation."],
  ["7.4", 7, "The importance of acting with integrity and building trust with stakeholders and colleagues."],
];

const manifest = CORE_REFS.map(([ref, section, title]) => {
  const base = {
    ref,
    section,
    section_name: SECTIONS[section],
    title,
    has_explicit_range: !NO_RANGE_REFS.includes(ref),
    learning_requirements: [`${ref} learning requirement 1`, `${ref} learning requirement 2`],
    spec_version: "v1.5",
    requirement_type: "core_criterion",
  };
  // The two criteria with no printed Range carry no range property at all.
  return base.has_explicit_range ? { ...base, range: [`${ref} range entry 1`, `${ref} range entry 2`] } : base;
});

check("the manifest is 38 criteria: 36 explicit-Range and 2 without", () => {
  assert.equal(manifest.length, 38);
  assert.equal(manifest.filter((c) => c.has_explicit_range).length, 36);
  assert.deepEqual(
    manifest.filter((c) => c.has_explicit_range === false).map((c) => c.ref),
    ["3.3", "5.1"],
  );
});

check("3.3 and 5.1 carry no range property at all", () => {
  for (const ref of NO_RANGE_REFS) {
    const found = manifest.find((c) => c.ref === ref);
    assert.equal(Object.prototype.hasOwnProperty.call(found, "range"), false);
  }
});

check("references are unique and in official order", () => {
  const refs = manifest.map((c) => c.ref);
  assert.equal(new Set(refs).size, 38);
  const key = (r) => {
    const [section, n] = r.split(".").map(Number);
    return section * 100 + n;
  };
  assert.deepEqual(refs, [...refs].sort((a, b) => key(a) - key(b)));
  assert.deepEqual(
    manifest.map((c) => c.section),
    refs.map((r) => Number(r.split(".")[0])),
  );
});

check("the whole manifest passes criterion validation", () => {
  const result = validateCriteria(manifest);
  assert.deepEqual(result.problems, []);
  assert.equal(result.ok, true);
});

check("a full row set for all 38 passes staged validation", () => {
  const byRef = Object.fromEntries(manifest.map((c) => [c.ref, c]));
  const allRows = manifest.map((c) =>
    row({
      criterion_ref: c.ref,
      topic_ref: `Section ${c.section}`,
      range_covered: coverageTargets(c),
      range_missing: [],
    }),
  );
  const result = validateStagedRows(allRows, byRef);
  assert.deepEqual(result.problems, []);
});

check("a criterion that does not state has_explicit_range is rejected", () => {
  const { has_explicit_range, ...withoutFlag } = manifest[0];
  assert.equal(has_explicit_range, true);
  const result = validateCriteria([withoutFlag]);
  assert.equal(result.ok, false);
  assert.ok(result.problems.some((p) => p.includes("does not state whether")));
});

check("an explicit-Range criterion with range absent is rejected", () => {
  const { range, ...withoutRange } = manifest[0];
  assert.equal(Array.isArray(range), true);
  const result = validateCriteria([withoutRange]);
  assert.equal(result.ok, false);
  assert.ok(result.problems.some((p) => p.includes("not transcribed (range absent)")));
});

check("an explicit-Range criterion with an empty range is rejected, distinctly", () => {
  const result = validateCriteria([{ ...manifest[0], range: [] }]);
  assert.equal(result.ok, false);
  assert.ok(result.problems.some((p) => p.includes("transcribed as empty")));
});

check("a no-Range criterion carrying range is rejected", () => {
  const found = manifest.find((c) => c.ref === "3.3");
  const result = validateCriteria([{ ...found, range: [] }]);
  assert.equal(result.ok, false);
  assert.ok(result.problems.some((p) => p.includes("carries a range property")));
});

check("a criterion with no learning requirements is rejected", () => {
  const result = validateCriteria([{ ...manifest[0], learning_requirements: [] }]);
  assert.equal(result.ok, false);
  assert.ok(result.problems.some((p) => p.includes("no learning requirements")));
});

check("a duplicate reference is rejected", () => {
  const result = validateCriteria([manifest[0], manifest[0]]);
  assert.equal(result.ok, false);
  assert.ok(result.problems.some((p) => p.includes("duplicate criterion reference")));
});

console.log(failed === 0 ? "\nAll coverage checks passed." : `\n${failed} coverage check(s) failed.`);
if (failed > 0) process.exit(1);