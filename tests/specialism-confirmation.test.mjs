import test from "node:test";
import assert from "node:assert/strict";
import { missingSpecialism, needsSpecialismCheck } from "../src/lib/specialisms.js";
import { planEnrolmentChanges } from "../src/lib/enrolmentPlan.js";

const spec = { id: "s1", occupational_specialisms: ["Business support", "Business improvement"] };
const enrolment = { id: "e1", specification_id: "s1", status: "active", occupational_specialism: "Business support" };

test("asks only when the recorded specialism may not be the student's own choice", () => {
  assert.equal(needsSpecialismCheck(enrolment, spec), true);
  assert.equal(needsSpecialismCheck({ ...enrolment, occupational_specialism: "" }, spec), true);
  assert.equal(needsSpecialismCheck({ ...enrolment, occupational_specialism: "Business improvement" }, spec), false);
  assert.equal(needsSpecialismCheck({ ...enrolment, specialism_confirmed_at: "2026-12-30T00:00:00Z" }, spec), false);
  assert.equal(needsSpecialismCheck({ ...enrolment }, { occupational_specialisms: [] }), false);
});

test("a course with specialisms cannot be saved without one", () => {
  const catalogue = { specifications: [spec] };
  assert.equal(missingSpecialism([{ spec: { id: "s1" }, specialism: "" }], catalogue), true);
  assert.equal(missingSpecialism([{ spec: { id: "s1" }, specialism: "Business support" }], catalogue), false);
  assert.equal(missingSpecialism([{ spec: { id: "alevel" }, specialism: "" }], catalogue), false);
});

test("only a new or changed specialism is recorded as confirmed", () => {
  const plan = (existing, specialism) => planEnrolmentChanges(existing, [{ spec, examYear: "2027", specialism }], "u1");
  assert.ok(plan([], "Business support").toCreate[0].specialism_confirmed_at);
  assert.ok(plan([enrolment], "Business improvement").toUpdate[0].specialism_confirmed_at);
  assert.equal(plan([enrolment], "Business support").toUpdate[0].specialism_confirmed_at, undefined);
});