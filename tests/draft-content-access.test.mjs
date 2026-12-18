/**
 * Draft-content access: flashcards and direct question marking.
 *
 * Run with: node tests/draft-content-access.test.mjs
 *
 * The pure rules are exercised directly. The read paths are checked at source
 * level, because the thing that would regress is a page or a server function
 * quietly going back to the entity — which no unit test of the rule would catch.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { canReadCard, filterReadableCards, isCurriculumCard } from "../src/lib/cardAccess.js";
import { canAnswerQuestion } from "../src/lib/questionAccess.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (rel) => fs.readFileSync(path.join(root, rel), "utf8");

let failures = 0;
function check(name, actual, expected) {
  try {
    assert.deepEqual(actual, expected);
    console.log(`PASS  ${name}`);
  } catch {
    failures += 1;
    console.error(`FAIL  ${name}\n      expected ${JSON.stringify(expected)}\n      actual   ${JSON.stringify(actual)}`);
  }
}
function section(title) {
  console.log(`\n— ${title} —`);
}

/* ---------- fixtures ---------- */

const student = { id: "student-1", role: "user" };
const otherStudent = { id: "student-2", role: "user" };
const admin = { id: "admin-1", role: "admin" };

// People 1 and People 2 stand in for the two topics a student already works
// through; People 3 is the draft.
const people1 = { id: "topic-people-1", title: "People 1", status: "published" };
const people2 = { id: "topic-people-2", title: "People 2", status: "published" };
const people3 = { id: "topic-people-3", title: "People 3", status: "draft_created" };

const unpublished = new Set([people3.id]);

const card = (id, topicId, extra = {}) => ({
  id,
  topic_id: topicId,
  is_custom: false,
  front: `front ${id}`,
  back: `back ${id}`,
  ...extra,
});
const question = (id, topicId) => ({ id, topic_id: topicId, prompt: `prompt ${id}` });

const cardP1 = card("card-p1", people1.id);
const cardP2 = card("card-p2", people2.id);
const cardP3 = card("card-p3", people3.id);

/* ---------- 1. published-topic flashcards stay accessible ---------- */

section("published flashcards remain accessible");

check("a student reads a People 1 card", canReadCard(cardP1, student, unpublished), true);
check("a student reads a People 2 card", canReadCard(cardP2, student, unpublished), true);
check("a signed-in student reads a published card", canReadCard(cardP1, student, new Set()), true);

/* ---------- 2. draft-topic flashcards are inaccessible ---------- */

section("draft flashcards are withheld");

check("a student cannot read a People 3 card", canReadCard(cardP3, student, unpublished), false);
check("another student cannot read a People 3 card", canReadCard(cardP3, otherStudent, unpublished), false);
check("a signed-out visitor cannot read a published card", canReadCard(cardP1, null, unpublished), false);
check("a missing card is never readable", canReadCard(null, student, unpublished), false);
check(
  "a mixed deck keeps only the published cards, in order",
  filterReadableCards([cardP1, cardP3, cardP2], student, unpublished).map((c) => c.id),
  ["card-p1", "card-p2"],
);
check("the draft card is still a curriculum card", isCurriculumCard(cardP3), true);

/* ---------- 3. admins keep draft flashcard access ---------- */

section("administrators keep draft access");

check("an admin reads a People 3 card", canReadCard(cardP3, admin, unpublished), true);
check(
  "an admin's deck keeps every card",
  filterReadableCards([cardP1, cardP3], admin, unpublished).map((c) => c.id),
  ["card-p1", "card-p3"],
);

/* ---------- 4. a student's own cards stay theirs ---------- */

section("custom cards belong to their author");

const ownCard = card("card-own", people1.id, { is_custom: true, created_by_id: student.id });
const othersCard = card("card-other", people1.id, { is_custom: true, created_by_id: otherStudent.id });

check("a student reads their own card", canReadCard(ownCard, student, unpublished), true);
check("a student cannot read another student's card", canReadCard(othersCard, student, unpublished), false);
check("a custom card is not a curriculum card", isCurriculumCard(ownCard), false);

/* ---------- 5. direct question-ID marking ---------- */

section("direct question-ID marking follows the topic");

check(
  "marking a People 1 question is allowed",
  canAnswerQuestion(question("q-p1", people1.id), people1, student),
  true,
);
check(
  "marking a People 2 question is allowed",
  canAnswerQuestion(question("q-p2", people2.id), people2, student),
  true,
);
check(
  "marking a People 3 question is refused",
  canAnswerQuestion(question("q-p3", people3.id), people3, student),
  false,
);
check(
  "an admin may mark a People 3 question",
  canAnswerQuestion(question("q-p3", people3.id), people3, admin),
  true,
);
check("a question with no topic is refused", canAnswerQuestion(question("q-none", ""), people1, student), false);
check("a missing question is refused", canAnswerQuestion(null, people1, student), false);
check(
  "a question whose topic did not load is refused",
  canAnswerQuestion(question("q-p1", people1.id), null, student),
  false,
);

/* ---------- 6. no student path reads the Flashcard entity ---------- */

section("every applicable read path is closed");

const walk = (dir, files = []) => {
  for (const entry of fs.readdirSync(path.join(root, dir), { withFileTypes: true })) {
    const rel = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(rel, files);
    else if (/\.(jsx?|mjs)$/.test(entry.name)) files.push(rel);
  }
  return files;
};

// A module that defines a server function never reaches the browser, so it is
// server code even though it lives beside the pages.
const clientCardReaders = walk("src")
  .filter((file) => !file.endsWith(".server.js"))
  .filter((file) => !/createServerFn/.test(read(file)))
  .filter((file) => /entities\.Flashcard\.filter/.test(read(file)));

check("no client code filters the Flashcard entity", clientCardReaders, []);

// The data layer is the path a determined student would use directly, so the
// curriculum branch is gone from the read rule itself.
const flashcardEntity = JSON.parse(read("base44/entities/Flashcard.jsonc"));
const authorOrAdmin = {
  $or: [{ created_by_id: "{{user.id}}" }, { user_condition: { role: "admin" } }],
};

check("the read rule is exactly creator-or-admin", flashcardEntity.rls?.read, authorOrAdmin);
check(
  "the read rule has no open curriculum branch",
  /is_custom/.test(JSON.stringify(flashcardEntity.rls?.read)),
  false,
);
check("the read rule has exactly two branches", flashcardEntity.rls?.read?.$or?.length, 2);
check("create is unchanged", flashcardEntity.rls?.create, authorOrAdmin);
check("update is unchanged", flashcardEntity.rls?.update, authorOrAdmin);
check("delete is unchanged", flashcardEntity.rls?.delete, authorOrAdmin);

// Nothing but the read rule may move, so the schema is pinned too.
check("the schema properties are untouched", Object.keys(flashcardEntity.properties || {}), [
  "specification_id",
  "topic_id",
  "topic_title",
  "front",
  "back",
  "difficulty",
  "spec_ref",
  "is_custom",
]);
check("the required fields are untouched", flashcardEntity.required, [
  "specification_id",
  "front",
  "back",
]);

// The endpoint is now the only route to a curriculum card, so it must still
// withhold a draft before it responds.
const cardFns = read("src/lib/card-fns.js");
check(
  "the endpoint asks only for the unpublished topics",
  /status: \{ \$ne: "published" \}/.test(cardFns),
  true,
);
check("the endpoint withholds before responding", /filterReadableCards\(/.test(cardFns), true);
check("the endpoint reads with the service role", /asServiceRole/.test(cardFns), true);

const questionFns = read("src/lib/question-fns.js");
check(
  "every question-ID endpoint passes the caller to the gate",
  (questionFns.match(/loadQuestion\(base44\.asServiceRole, data\.questionId, context\.user\)/g) || []).length,
  3,
);
check("the gate resolves the question's topic", /canAnswerQuestion\(question, topic, user\)/.test(questionFns), true);

/* ---------- 7. People 1 and People 2 behave as before ---------- */

section("existing People 1 and People 2 behaviour is unchanged");

check(
  "both published topics still deliver their cards and questions",
  [people1, people2].map((topic) => {
    const id = topic.id;
    return [
      canReadCard(card(`card-${id}`, id), student, unpublished),
      canAnswerQuestion(question(`q-${id}`, id), topic, student),
    ];
  }),
  [
    [true, true],
    [true, true],
  ],
);

/* ---------- result ---------- */

console.log("");
if (failures) {
  console.error(`${failures} check(s) failed.`);
  process.exit(1);
}
console.log("All draft-content access checks passed.");