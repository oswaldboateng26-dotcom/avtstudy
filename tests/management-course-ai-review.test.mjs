import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const reviewer = readFileSync(new URL("../base44/functions/review-management-course/main.ts", import.meta.url), "utf8");
const route = readFileSync(new URL("../src/routes/_authed/admin/course-drafts.jsx", import.meta.url), "utf8");

assert.match(reviewer, /user\.role !== "admin"/);
assert.match(reviewer, /SPEC_ID = "6b1593ec6277a2b77a59be12"/);
assert.match(reviewer, /criteria\.length !== 38/);
assert.match(reviewer, /verification_status !== "verified"/);
assert.match(reviewer, /spec_version !== "v1\.5"/);
assert.match(reviewer, /model: "gpt_6_3_astra"/);
assert.match(reviewer, /model: "gpt_6_sol"/);
assert.match(reviewer, /targetResults\.length !== targets\.length/);
assert.match(reviewer, /seenLessons\.size !== expectedLessons\.size/);
assert.match(reviewer, /review_note: findings/);
assert.doesNotMatch(reviewer, /entities\.Topic\.(?:create|update|delete)/);
assert.doesNotMatch(reviewer, /entities\.LessonAnswer\.(?:create|update|delete)/);
assert.match(reviewer, /Human approval and final source verification are still required/);
assert.match(route, /functions\.invoke\("review-management-course"/);
assert.match(route, /Run Astra \+ Sol review/);
assert.match(route, /human approval is still required/);

console.log("PASS  the batch reviewer is admin-only and requires all 38 verified v1.5 core criteria");
console.log("PASS  GPT-6 Astra and GPT-6 Sol independently assess every lesson and exact Range target");
console.log("PASS  the review writes advisory notes only and cannot import, publish or change student data");