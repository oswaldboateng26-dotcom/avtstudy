/**
 * Tests for the topic record a completed lesson writes.
 *
 * Run with:
 *   node tests/lesson-topic-minutes.test.mjs
 *
 * The rule under test: every completed lesson adds its measured time to the
 * topic, and the status only ever rises from "not_started" to "learning". The
 * defect this guards against is the second lesson in a topic silently losing
 * its study minutes, because the write only happened while the topic was still
 * "not_started".
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { topicProgressAfterLesson } from "../src/lib/topicProgress.js";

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

const NOW = "2026-12-17T11:30:00.000Z";
const progress = (status, minutes) => ({ id: "tp1", status, minutes_studied: minutes });

/* ---------- 1. the first lesson in a topic ---------- */

check("the first completed lesson starts the topic at learning", () => {
  const row = topicProgressAfterLesson(null, 12, NOW);
  assert.equal(row.status, "learning");
  assert.equal(row.minutes_studied, 12);
  assert.equal(row.last_studied, NOW);
});

check("a topic still marked not_started moves to learning", () => {
  const row = topicProgressAfterLesson(progress("not_started", 0), 8, NOW);
  assert.equal(row.status, "learning");
  assert.equal(row.minutes_studied, 8);
});

/* ---------- 2. every later lesson adds its minutes (the regression) ---------- */

check("a second lesson in a topic already learning adds its minutes", () => {
  const row = topicProgressAfterLesson(progress("learning", 12), 9, NOW);
  assert.equal(row.minutes_studied, 21, "the second lesson's minutes were dropped");
  assert.equal(row.status, "learning");
});

check("minutes accumulate across several lessons", () => {
  let row = progress("not_started", 0);
  for (const minutes of [5, 7, 3]) {
    row = { ...row, ...topicProgressAfterLesson(row, minutes, NOW) };
  }
  assert.equal(row.minutes_studied, 15);
});

check("a topic at a later status still gains its minutes", () => {
  const row = topicProgressAfterLesson(progress("mastered", 40), 6, NOW);
  assert.equal(row.minutes_studied, 46, "study time is recorded whatever the status");
  assert.equal(row.status, "mastered", "an existing status must not be reset");
});

/* ---------- 3. a lesson never masters a topic on its own ---------- */

check("a lesson never produces a mastered topic", () => {
  assert.notEqual(topicProgressAfterLesson(null, 10, NOW).status, "mastered");
  assert.notEqual(topicProgressAfterLesson(progress("not_started", 0), 10, NOW).status, "mastered");
});

/* ---------- 4. odd input cannot corrupt the total ---------- */

check("a missing or non-numeric duration adds nothing", () => {
  assert.equal(topicProgressAfterLesson(progress("learning", 10), undefined, NOW).minutes_studied, 10);
  assert.equal(topicProgressAfterLesson(progress("learning", 10), "abc", NOW).minutes_studied, 10);
});

check("a topic with no stored minutes starts from zero", () => {
  assert.equal(topicProgressAfterLesson({ id: "tp1", status: "learning" }, 4, NOW).minutes_studied, 4);
});

/* ---------- 5. the lesson screen uses this rule, and one row only ---------- */

check("the lesson screen writes the topic through this rule", () => {
  const source = read("src/routes/_authed/lesson.$topicId.$lessonKey.jsx");
  assert.match(source, /topicProgressAfterLesson\(data\.topicProgress, minutes\)/);
});

check("the lesson screen updates the existing topic row instead of guarding on status", () => {
  const source = read("src/routes/_authed/lesson.$topicId.$lessonKey.jsx");
  assert.ok(
    !/progress\.status === "not_started"/.test(source),
    "the status guard is what dropped the second lesson's minutes",
  );
  assert.match(source, /TopicProgress\.update\(data\.topicProgress\.id/);
});

check("completing a lesson creates at most one topic row", () => {
  const source = read("src/routes/_authed/lesson.$topicId.$lessonKey.jsx");
  const creates = source.match(/TopicProgress\.create\(/g) || [];
  assert.equal(creates.length, 1, "a second create path would duplicate the topic record");
});

/* ---------- 6. the existing protections are untouched ---------- */

check("the topic still reads only the signed-in student's row", () => {
  const source = read("src/routes/_authed/lesson.$topicId.$lessonKey.jsx");
  assert.match(source, /TopicProgress\.filter\(\{ user_id: user\.id, topic_id: topicId \}/);
});

if (failed) {
  console.log(`\n${failed} FAILED`);
  process.exit(1);
}
console.log("\nALL PASS");