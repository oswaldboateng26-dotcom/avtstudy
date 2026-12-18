import assert from "node:assert/strict";
import {
  PUBLISHED_STATUS,
  canOpenTopic,
  filterOpenTopics,
  isAdminUser,
  isTopicPublished,
} from "../src/lib/topicAccess.js";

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

console.log("— topic access: unpublished topics are closed to students —");

const student = { id: "u_student", role: "user" };
const admin = { id: "u_admin", role: "admin" };
const anonymous = null;

const published = {
  id: "t_published",
  title: "A published topic",
  status: "published",
  lessons: [{ key: "l1", title: "A lesson" }],
};

// The real draft: People 3, created but deliberately not published.
const people3 = {
  id: "6b2529ac861544fe360050fd",
  title: "Managing and developing people",
  status: "draft_created",
  lessons: [{ key: "l1", title: "Approaches to managing and leading people" }],
};

// The real published topics whose access must not change.
const people1 = { id: "6b159656ad8b28ec8c239af9", status: "published" };
const people2 = { id: "6b159656166b6f2ca875554f", status: "published" };

check("1. a published topic remains accessible to an eligible student", () => {
  assert.equal(isTopicPublished(published), true);
  assert.equal(canOpenTopic(published, student), true);
});

check("2. a draft topic is excluded from a student's topic list", () => {
  const visible = filterOpenTopics([published, people3], student);
  assert.deepEqual(
    visible.map((topic) => topic.id),
    [published.id],
  );
});

check("3. direct access to a draft topic is denied", () => {
  assert.equal(canOpenTopic(people3, student), false);
});

check("4. direct access to a draft topic's lesson is denied", () => {
  // The lesson exists and is addressable by key, so the status alone must deny it.
  assert.equal((people3.lessons || []).length, 1);
  assert.equal(canOpenTopic(people3, student), false);

  // The same lesson shape on a published topic is allowed, proving the decision
  // comes from the topic's status and not from the lesson's contents.
  assert.equal(canOpenTopic({ ...published, lessons: people3.lessons }, student), true);
});

check("5. an unauthorised caller cannot retrieve draft content", () => {
  const unauthorised = [anonymous, undefined, {}, { role: "user" }, { role: "student" }, { role: "" }];
  for (const user of unauthorised) {
    assert.equal(canOpenTopic(people3, user), false, `allowed: ${JSON.stringify(user)}`);
  }
});

check("6. an administrator can still inspect a draft topic", () => {
  assert.equal(isAdminUser(admin), true);
  assert.equal(canOpenTopic(people3, admin), true);
  assert.equal(filterOpenTopics([people1, people2, people3], admin).length, 3);
});

check("7. existing published People 1 and People 2 access is unchanged", () => {
  assert.equal(canOpenTopic(people1, student), true);
  assert.equal(canOpenTopic(people2, student), true);
  assert.equal(filterOpenTopics([people1, people2, people3], student).length, 2);
});

check("only 'published' opens a topic to a student", () => {
  const closed = [
    "not_researched",
    "research_in_progress",
    "draft_created",
    "awaiting_verification",
    "verified",
    "needs_updating",
  ];
  for (const status of closed) {
    assert.equal(canOpenTopic({ id: `t_${status}`, status }, student), false, status);
  }
  assert.equal(PUBLISHED_STATUS, "published");
});

check("a topic with no status at all is closed", () => {
  assert.equal(canOpenTopic({ id: "t_nostatus" }, student), false);
  assert.equal(canOpenTopic({ id: "t_nostatus", status: "" }, student), false);
});

check("a missing record is never open, even to an administrator", () => {
  assert.equal(canOpenTopic(null, admin), false);
  assert.equal(canOpenTopic(undefined, admin), false);
});

check("a published topic stays open to a signed-out visitor", () => {
  // The public preview and the course outline are read without an account.
  assert.equal(canOpenTopic(published, anonymous), true);
});

check("filtering preserves order, never mutates, and tolerates junk input", () => {
  const input = [people1, people3, { id: "t_verified", status: "verified" }, people2];
  const copy = [...input];
  const visible = filterOpenTopics(input, student);
  assert.deepEqual(
    visible.map((topic) => topic.id),
    [people1.id, people2.id],
  );
  assert.deepEqual(input, copy);
  assert.equal(filterOpenTopics(null, student).length, 0);
  assert.equal(filterOpenTopics(undefined, student).length, 0);
  assert.equal(filterOpenTopics([], student).length, 0);
});

console.log(
  failed === 0 ? "\nAll topic access checks passed." : `\n${failed} topic access check(s) failed.`,
);
if (failed > 0) process.exit(1);