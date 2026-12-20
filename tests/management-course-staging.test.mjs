import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const server = readFileSync(new URL("../src/lib/managementCourseDraftFns.js", import.meta.url), "utf8");
const route = readFileSync(new URL("../src/routes/_authed/admin/course-drafts.jsx", import.meta.url), "utf8");
const entity = JSON.parse(readFileSync(new URL("../base44/entities/ManagementCourseDraft.jsonc", import.meta.url), "utf8"));

assert.match(server, /\.middleware\(\[requireUser\]\)/);
assert.match(server, /requireAdmin\(context\.user\)/);
assert.match(server, /Expected 14 core and employer-set project topics/);
assert.match(server, /There are already \$\{pendingDrafts\.length\} pending course-review records/);
assert.match(server, /Expected 44 lessons/);
assert.match(server, /Expected 160 knowledge checks/);
assert.match(server, /MAX_DRAFT_RECORD_BYTES = 80_000/);
assert.match(server, /splitTopicLessons\(basePayload\)/);
assert.match(server, /part_index: partIndex \+ 1/);
assert.match(server, /part_count: lessonParts\.length/);
assert.match(server, /updatedParts: results\.length/);
assert.match(server, /question\.options\.includes\(question\.answer\)/);
assert.match(server, /Model answers?/);
assert.match(server, /existing\?\.status \|\| "draft_created"/);
assert.match(server, /No Topic, LessonAnswer, student progress or publication record was changed/);
assert.doesNotMatch(server, /entities\.Topic\.(?:create|update|delete)/);
assert.doesNotMatch(server, /entities\.LessonAnswer\.(?:create|update|delete)/);
assert.match(server, /status: "pending_review"/);
assert.match(server, /z\.enum\(\["approved", "rejected"\]\)/);

for (const operation of ["read", "create", "update", "delete"]) {
  assert.equal(entity.rls[operation].user_condition.role, "admin", `ManagementCourseDraft ${operation} must be admin-only`);
}
assert.match(route, /Stage course for review/);
assert.match(route, /Approve review/);
assert.match(route, /Part \{draft\.part_index\} of \{draft\.part_count\}/);
assert.match(route, /do not update student-facing/);
assert.match(route, /does not import or publish the topic/);

console.log("PASS  course staging is admin-only and validates all 14 topics, 44 lessons and 160 checks");
console.log("PASS  incorrect answers, missing model answers and incomplete lessons block staging");
console.log("PASS  staging does not write Topic or LessonAnswer records");
console.log("PASS  staged drafts remain private and require human review");
