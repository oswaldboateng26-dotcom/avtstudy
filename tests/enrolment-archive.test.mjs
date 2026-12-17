/**
 * Tests for removing a qualification without losing learning history.
 *
 * Run with:
 *   node tests/enrolment-archive.test.mjs
 *
 * The rule under test: removing a course archives the enrolment and touches
 * nothing else. Every progress, card, session and exam record keeps pointing at
 * the same enrolment, so re-enrolling restores it exactly.
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { isActiveEnrolment, planEnrolmentChanges } from "../src/lib/enrolmentPlan.js";

const read = (file) => readFileSync(fileURLToPath(new URL(`../${file}`, import.meta.url)), "utf8");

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

const spec = (id, name) => ({ id, subject_name: name, qualification_type: "t_level", awarding_body: "Pearson", code: "C1", title: `${name} title` });
const selectionFor = (s, extra = {}) => ({ spec: s, examYear: "2027", specialism: "", ...extra });

const MANAGEMENT = spec("spec_mgmt", "Management and Administration");
const ACCOUNTING = spec("spec_acct", "Accounting");

const enrolment = (id, s, status = "active") => ({
  id,
  user_id: "student_1",
  specification_id: s.id,
  subject_name: s.subject_name,
  qualification_type: s.qualification_type,
  awarding_body: s.awarding_body,
  spec_code: s.code,
  spec_title: s.title,
  exam_year: "2027",
  occupational_specialism: "",
  status,
});

/* ---------- 1. removing archives, it does not delete ---------- */

check("removing a qualification archives the enrolment", () => {
  const all = [enrolment("e1", MANAGEMENT), enrolment("e2", ACCOUNTING)];
  const plan = planEnrolmentChanges(all, [selectionFor(MANAGEMENT)], "student_1");

  assert.deepEqual(plan.toArchive, [{ id: "e2", status: "archived" }]);
  assert.deepEqual(plan.toCreate, [], "nothing should be created");
  assert.equal(plan.toUpdate.length, 1);
  assert.equal(plan.toUpdate[0].id, "e1");
  assert.equal(plan.toUpdate[0].status, "active");
});

check("the plan carries no delete instruction at all", () => {
  const plan = planEnrolmentChanges([enrolment("e1", MANAGEMENT)], [], "student_1");
  assert.deepEqual(Object.keys(plan).sort(), ["toArchive", "toCreate", "toUpdate"]);
  assert.deepEqual(plan.toArchive, [{ id: "e1", status: "archived" }]);
});

check("an already archived qualification is not archived twice", () => {
  const all = [enrolment("e1", MANAGEMENT, "archived")];
  const plan = planEnrolmentChanges(all, [], "student_1");
  assert.deepEqual(plan.toArchive, []);
});

/* ---------- 2. keeping a qualification keeps its record ---------- */

check("a kept qualification is updated in place", () => {
  const all = [enrolment("e1", MANAGEMENT)];
  const plan = planEnrolmentChanges(all, [selectionFor(MANAGEMENT, { examYear: "2028" })], "student_1");
  assert.equal(plan.toCreate.length, 0);
  assert.equal(plan.toUpdate[0].id, "e1");
  assert.equal(plan.toUpdate[0].exam_year, "2028");
});

/* ---------- 3. re-enrolling restores the same record ---------- */

check("re-enrolling reactivates the archived enrolment instead of duplicating it", () => {
  const all = [enrolment("e1", MANAGEMENT, "archived"), enrolment("e2", ACCOUNTING)];
  const plan = planEnrolmentChanges(all, [selectionFor(MANAGEMENT), selectionFor(ACCOUNTING)], "student_1");

  assert.equal(plan.toCreate.length, 0, "a second enrolment would orphan the history");
  const revived = plan.toUpdate.find((row) => row.specification_id === MANAGEMENT.id);
  assert.equal(revived.id, "e1", "the original id must be reused so progress reattaches");
  assert.equal(revived.status, "active");
});

check("re-enrolling a qualification never studied creates one row", () => {
  const plan = planEnrolmentChanges([], [selectionFor(MANAGEMENT)], "student_1");
  assert.equal(plan.toCreate.length, 1);
  assert.equal(plan.toCreate[0].user_id, "student_1");
  assert.equal(plan.toCreate[0].status, "active");
});

/* ---------- 4. archived courses drop out of active lists ---------- */

check("an archived enrolment is not a current course", () => {
  assert.equal(isActiveEnrolment(enrolment("e1", MANAGEMENT, "archived")), false);
  assert.equal(isActiveEnrolment(enrolment("e1", MANAGEMENT, "active")), true);
  assert.equal(isActiveEnrolment({ specification_id: "x" }), true, "a record without a status is treated as active");
});

/* ---------- 5. no destructive call in the enrolment flow ---------- */

check("the enrolment saver never deletes", () => {
  const source = read("src/lib/enrolments.js");
  assert.ok(!/\.delete\(|deleteMany/.test(source), "removing a qualification must not delete anything");
});

check("no learning-history record is deleted when subjects change", () => {
  const sources = [read("src/lib/enrolments.js"), read("src/routes/_authed/my-qualifications.jsx")];
  for (const text of sources) {
    for (const entity of ["TopicProgress", "LessonProgress", "CardReview", "StudySession", "PlanItem", "Achievement", "AiConversation"]) {
      assert.ok(!new RegExp(`${entity}\\.delete`).test(text), `${entity} is deleted in the qualification flow`);
    }
  }
});

/* ---------- 6. archived courses are excluded from every active screen ---------- */

check("the study hook separates archived from current courses", () => {
  const hook = read("src/hooks/useStudy.js");
  assert.match(hook, /enrolments: all\.filter\(isActiveEnrolment\)/);
  assert.match(hook, /archivedEnrolments: all\.filter\(\(e\) => !isActiveEnrolment\(e\)\)/);
  assert.match(hook, /enrolments: query\.data\?\.enrolments \|\| \[\]/, "screens still receive an enrolments list");
});

check("the qualifications screen restores rather than recreates", () => {
  const screen = read("src/routes/_authed/my-qualifications.jsx");
  assert.match(screen, /Enrolment\.update\(enrolment\.id, \{ status: "active" \}\)/);
  assert.ok(!/Enrolment\.create|Enrolment\.bulkCreate/.test(screen), "restoring must not create a second enrolment");
});

/* ---------- 7. a student only ever touches their own rows ---------- */

check("the saver only reads and writes the caller's enrolments", () => {
  const source = read("src/lib/enrolments.js");
  assert.match(source, /Enrolment\.filter\(\{ user_id: userId \}/);
  assert.ok(!/Enrolment\.filter\(\{\s*\}\s*\)/.test(source), "an unscoped read would reach other students");
});

check("the plan only touches the rows it was given", () => {
  const mine = [enrolment("e1", MANAGEMENT)];
  const plan = planEnrolmentChanges(mine, [], "student_1");
  assert.deepEqual(plan.toArchive.map((r) => r.id), ["e1"]);
  assert.ok(plan.toUpdate.every((r) => mine.some((m) => m.id === r.id)));
});

/* ---------- 8. the schema still describes an archive ---------- */

check("Enrolment can be archived, and starts active", () => {
  const raw = read("base44/entities/Enrolment.jsonc");
  const parsed = JSON.parse(
    raw.split("\n").filter((line) => !line.trim().startsWith("//")).join("\n").replace(/,(\s*[}\]])/g, "$1"),
  );
  assert.deepEqual(parsed.properties.status.enum, ["active", "archived"]);
  assert.equal(parsed.properties.status.default, "active");
});

check("Enrolment rows stay private to their owner", () => {
  const raw = read("base44/entities/Enrolment.jsonc");
  const parsed = JSON.parse(
    raw.split("\n").filter((line) => !line.trim().startsWith("//")).join("\n").replace(/,(\s*[}\]])/g, "$1"),
  );
  assert.ok(parsed.rls?.read, "Enrolment.read must be restricted");
  assert.ok(parsed.rls?.delete, "Enrolment.delete must be restricted");
  assert.ok(JSON.stringify(parsed.rls.read).includes("{{user.id}}"), "reads are not scoped to the signed-in student");
});

if (failed) {
  console.log(`\n${failed} FAILED`);
  process.exit(1);
}
console.log("\nALL PASS");