/**
 * Guards the teacher's view of one student's topic progress.
 *
 * A topic can hold more than one TopicProgress row: the writers read before they
 * write, so two calls arriving together can both create one. The teacher's screen
 * showed that as the same topic listed twice, and counted it twice in "topics
 * studied".
 *
 * These assertions pin the correction: duplicates merge into one row, counters
 * are summed rather than one row being picked, the most advanced status wins by
 * the app's existing progression, the latest study date survives, and the public
 * projection still carries exactly the same seven fields.
 */
import assert from "node:assert/strict";
import { mergeTopicRows, summariseTopicRows, topicProjection } from "../src/lib/classLogic.js";

const results = [];
const check = (name, fn) => {
  fn();
  results.push(name);
};

let seq = 0;
/** One stored TopicProgress row, with only the fields this module reads. */
const row = (over = {}) => ({
  id: over.id || `row-${++seq}`,
  user_id: "student-1",
  topic_id: "topic-1",
  topic_title: "Compliance, data protection and audit",
  status: "learning",
  minutes_studied: 0,
  cards_reviewed: 0,
  questions_attempted: 0,
  questions_correct: 0,
  last_studied: "2026-12-17T20:00:00.000Z",
  ...over,
});

/* 1. Duplicate rows holding different halves of the work are summed, not picked. */
{
  const merged = mergeTopicRows([
    row({ minutes_studied: 10, cards_reviewed: 2, questions_attempted: 3, questions_correct: 2, status: "learning" }),
    row({ minutes_studied: 5, cards_reviewed: 1, questions_attempted: 2, questions_correct: 1, status: "confident" }),
  ]);

  check("split counters merge into one row", () => assert.equal(merged.length, 1));
  check("minutes are summed (10 + 5)", () => assert.equal(merged[0].minutes_studied, 15));
  check("cards are summed (2 + 1)", () => assert.equal(merged[0].cards_reviewed, 3));
  check("attempted checks are summed (3 + 2)", () => assert.equal(merged[0].questions_attempted, 5));
  check("correct checks are summed (2 + 1)", () => assert.equal(merged[0].questions_correct, 3));
  check("most advanced status wins (confident over learning)", () => assert.equal(merged[0].status, "confident"));
}

/* 2. The case seen in the database: two identical rows, both empty. */
{
  const merged = mergeTopicRows([row(), row()]);

  check("identical duplicates collapse to one row", () => assert.equal(merged.length, 1));
  check("identical duplicates keep their zero counters", () => {
    assert.equal(merged[0].minutes_studied, 0);
    assert.equal(merged[0].questions_attempted, 0);
  });
  check("identical duplicates keep the status", () => assert.equal(merged[0].status, "learning"));
}

/* 3. Distinct topics are never merged, and their order is kept. */
{
  const merged = mergeTopicRows([
    row({ topic_id: "topic-a", topic_title: "First topic" }),
    row({ topic_id: "topic-b", topic_title: "Second topic" }),
  ]);

  check("distinct topics stay separate", () => assert.equal(merged.length, 2));
  check("order is preserved", () => assert.deepEqual(merged.map((r) => r.topic_id), ["topic-a", "topic-b"]));
}

/* 4. Status selection follows the existing progression, in either order. */
{
  const pair = (first, second) => mergeTopicRows([row({ status: first }), row({ status: second })])[0].status;

  check("learning + needs_practice → needs_practice", () => assert.equal(pair("learning", "needs_practice"), "needs_practice"));
  check("needs_practice + confident → confident", () => assert.equal(pair("needs_practice", "confident"), "confident"));
  check("confident + mastered → mastered", () => assert.equal(pair("confident", "mastered"), "mastered"));
  check("mastered + learning → mastered (order independent)", () => assert.equal(pair("mastered", "learning"), "mastered"));
  check("not_started + learning → learning", () => assert.equal(pair("not_started", "learning"), "learning"));
  check("an unknown status never outranks a real one", () => assert.equal(pair("something_else", "learning"), "learning"));
  check("an unknown status falls back to not_started", () => assert.equal(pair("something_else", "not_started"), "not_started"));
}

/* 5. The latest study date survives, whichever row carries it. */
{
  const latest = "2026-12-17T21:30:00.000Z";
  const earlier = "2026-12-17T19:00:00.000Z";

  check("latest last_studied wins when it is second", () => {
    assert.equal(mergeTopicRows([row({ last_studied: earlier }), row({ last_studied: latest })])[0].last_studied, latest);
  });
  check("latest last_studied wins when it is first", () => {
    assert.equal(mergeTopicRows([row({ last_studied: latest }), row({ last_studied: earlier })])[0].last_studied, latest);
  });
}

/* 6. The aggregate that was inflated: 7 stored rows across 5 topics. */
{
  const stored = [
    row({ topic_id: "t1", status: "learning" }),
    row({ topic_id: "t1", status: "learning" }),
    row({ topic_id: "t2", status: "learning" }),
    row({ topic_id: "t2", status: "learning" }),
    row({ topic_id: "t3", status: "learning", questions_attempted: 2, questions_correct: 1 }),
    row({ topic_id: "t4", status: "learning" }),
    row({ topic_id: "t5", status: "not_started" }),
  ];

  // 7 rows, one of them not_started: the unmerged count is 6, the true count is 4.
  check("unmerged rows over-count studied topics (6)", () => assert.equal(summariseTopicRows(stored).topics_studied, 6));
  check("merged rows count distinct studied topics (4)", () => assert.equal(summariseTopicRows(mergeTopicRows(stored)).topics_studied, 4));
  check("merged check totals are unchanged (2 attempted, 1 correct)", () => {
    const merged = mergeTopicRows(stored);
    assert.equal(merged.reduce((n, r) => n + r.questions_attempted, 0), 2);
    assert.equal(merged.reduce((n, r) => n + r.questions_correct, 0), 1);
  });
}

/* 7. The response shape a teacher receives is untouched. */
{
  const projected = topicProjection(mergeTopicRows([row({ minutes_studied: 4 }), row({ minutes_studied: 6 })])[0]);

  check("projection keeps exactly the seven shared fields", () => {
    assert.deepEqual(Object.keys(projected).sort(), [
      "cards_reviewed",
      "last_studied",
      "minutes_studied",
      "questions_attempted",
      "questions_correct",
      "status",
      "topic_title",
    ]);
  });
  check("projection never exposes a record id", () => {
    assert.equal("topic_id" in projected, false);
    assert.equal("id" in projected, false);
  });
  check("merged minutes reach the projection", () => assert.equal(projected.minutes_studied, 10));
}

console.log(results.map((name) => `PASS  ${name}`).join("\n"));
console.log(`\n${results.length} checks passed`);