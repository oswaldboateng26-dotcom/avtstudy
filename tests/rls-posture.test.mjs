/**
 * Guards the row-level security posture of the entities that hold student data.
 *
 * A rule that is absent, or an empty object, leaves that operation open to
 * everyone — anonymous visitors included. These assertions fail the moment one
 * of those entities is loosened, which is exactly the change that is easiest to
 * make by accident.
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const entityPath = (name) =>
  fileURLToPath(new URL(`../base44/entities/${name}.jsonc`, import.meta.url));

/** Reads an entity schema, tolerating // comments the way the platform does. */
function readEntity(name) {
  const raw = readFileSync(entityPath(name), "utf8");
  const withoutComments = raw
    .split("\n")
    .filter((line) => !line.trim().startsWith("//"))
    .join("\n");
  return JSON.parse(withoutCommentTrailing(withoutComments));
}

const withoutCommentTrailing = (text) => text.replace(/,(\s*[}\]])/g, "$1");

const isOpen = (rule) => rule === undefined || rule === null || rule === true || (typeof rule === "object" && Object.keys(rule).length === 0);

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

// Every one of these belongs to one student (or to the operator's inbox) and
// must never be world-readable.
const PRIVATE = [
  "StudentProfile",
  "Enrolment",
  "TopicProgress",
  "LessonProgress",
  "CardReview",
  "StudySession",
  "Achievement",
  "AiConversation",
  "PlanItem",
  "Enquiry",
  "Institution",
  "VLevelInterest",
];

console.log("— student and operator data is never world-readable —");
for (const name of PRIVATE) {
  check(`${name}: read is restricted`, () => {
    const entity = readEntity(name);
    assert.ok(entity.rls, `${name} has no rls block at all`);
    assert.equal(
      isOpen(entity.rls.read),
      false,
      `${name}.read is open — any visitor could read every record`,
    );
  });
}

console.log("— student data is never world-writable —");
for (const name of PRIVATE) {
  check(`${name}: create, update and delete are restricted`, () => {
    const entity = readEntity(name);
    for (const op of ["create", "update", "delete"]) {
      assert.equal(
        isOpen(entity.rls?.[op]),
        false,
        `${name}.${op} is open to everyone`,
      );
    }
  });
}

console.log("— the public catalogue stays readable, so the site is not locked out —");
for (const name of ["Subject", "Specification", "SpecComponent", "ExamEntry", "OfficialResource"]) {
  check(`${name}: read stays public`, () => {
    const entity = readEntity(name);
    assert.equal(
      isOpen(entity.rls?.read),
      true,
      `${name}.read is no longer open — public catalogue pages would break`,
    );
  });
}

// Topic is the deliberate exception. The catalogue is public only for published
// topics: a visitor or a student can read a released topic, and a draft stays
// readable by administrators alone, who still need to inspect and edit it.
check("Topic: read is published-or-admin", () => {
  const entity = readEntity("Topic");
  assert.deepEqual(
    entity.rls?.read,
    { $or: [{ "data.status": "published" }, { user_condition: { role: "admin" } }] },
    "Topic.read must let everyone read published topics and only admins read the rest",
  );
});

console.log("— the public catalogue stays admin-writable —");
for (const name of ["Subject", "Specification", "Topic", "Question", "ExamEntry"]) {
  check(`${name}: writes are admin-only`, () => {
    const entity = readEntity(name);
    for (const op of ["create", "update", "delete"]) {
      assert.deepEqual(
        entity.rls?.[op],
        { user_condition: { role: "admin" } },
        `${name}.${op} is not admin-only`,
      );
    }
  });
}

console.log("— the answer key is not reachable through the raw entity —");
check("Question: read is admin-only", () => {
  const entity = readEntity("Question");
  assert.deepEqual(
    entity.rls?.read,
    { user_condition: { role: "admin" } },
    "questions are readable outside the server-authoritative delivery path",
  );
});

check("LessonAnswer: every operation is admin-only", () => {
  const entity = readEntity("LessonAnswer");
  for (const op of ["create", "read", "update", "delete"]) {
    assert.deepEqual(
      entity.rls?.[op],
      { user_condition: { role: "admin" } },
      `LessonAnswer.${op} is not admin-only`,
    );
  }
});

console.log("— leaderboard consent is opt-in —");
check("StudentProfile.leaderboard_opt_in defaults to false", () => {
  const entity = readEntity("StudentProfile");
  assert.equal(
    entity.properties.leaderboard_opt_in.default,
    false,
    "a missing value would be read as consent",
  );
});

if (failed) {
  console.log(`\n${failed} FAILED`);
  process.exit(1);
}
console.log("\nALL PASS");