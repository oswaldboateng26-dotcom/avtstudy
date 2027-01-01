/**
 * The full-notes trial on the free topic previews.
 *
 * Run with: node --import ./tests/alias.mjs tests/topic-preview-full-notes.test.mjs
 *
 * Five Management and Administration topics publish their whole teaching notes
 * without an account. Everything here is about the boundary that keeps that
 * safe: the full text leaves the server only for a listed, published topic, and
 * nothing else from the topic record travels with it.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import {
  TRIAL_FULL_NOTES,
  hasFullNotes,
  previewTopicFields,
  sampleExcerpt,
} from "../src/lib/publicTopics.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (rel) => fs.readFileSync(path.join(root, rel), "utf8");

let failures = 0;
function check(name, fn) {
  try {
    fn();
    console.log(`PASS  ${name}`);
  } catch (error) {
    failures += 1;
    console.log(`FAIL  ${name}\n      ${error.message}`);
  }
}

/* ---------- fixtures ---------- */

const LISTED = { courseSlug: "management-and-administration", topicSlug: "change-management-models-and-leading-change" };
const UNLISTED = { courseSlug: "management-and-administration", topicSlug: "finance-for-business-managers" };

// Long enough that the extract must be shorter than the notes, and marked with
// text that must never appear in a public result.
const NOTES = `## Why change fails\n\n${"Change programmes fail when the people who have to work differently are not involved. ".repeat(40)}\n\n## Lewin\n\n${"Unfreeze, change, refreeze. ".repeat(40)}`;

const record = (extra = {}) => ({
  id: "topic-record-id",
  spec_ref: "3.1",
  title: "Change management models and leading change",
  status: "published",
  summary: "How organisations plan and lead change, and why so many change programmes fail.",
  learning_objectives: ["Explain Lewin", "Apply Kotter", "Evaluate resistance"],
  key_terms: ["Unfreeze", "Refreeze", "Guiding coalition"],
  exam_tips: ["Name the model before you apply it"],
  estimated_minutes: 45,
  last_verified: "2026-12-01",
  notes: NOTES,
  // Everything below must stay on the server.
  lessons: [{ key: "l1", title: "Lewin", understand: "SECRET LESSON TEACHING", check: [{ q: "SECRET CHECK" }] }],
  check: [{ question: "SECRET TOPIC CHECK" }],
  questions: [{ prompt: "SECRET QUESTION", answer: "SECRET ANSWER" }],
  flashcards: [{ front: "SECRET CARD FRONT", back: "SECRET CARD BACK" }],
  ...extra,
});

const fields = (opts, extra) => previewTopicFields(record(extra), opts);

/* ---------- the trial list ---------- */

check("1. the trial lists exactly the five approved Management topics", () => {
  assert.equal(TRIAL_FULL_NOTES.length, 5);
  assert.deepEqual(
    TRIAL_FULL_NOTES.map((entry) => entry.topic).sort(),
    [
      "change-management-models-and-leading-change",
      "organisational-types-purposes-and-cultures",
      "people-teams-motivation-and-adapting-your-behaviour",
      "policies-procedures-and-workplace-documentation",
      "project-planning-tools-and-risk",
    ],
  );
  for (const entry of TRIAL_FULL_NOTES) {
    assert.equal(entry.course, "management-and-administration");
    assert.equal(hasFullNotes(entry.course, entry.topic), true);
  }
});

check("2. the same topic on another course, or another topic, is not listed", () => {
  assert.equal(hasFullNotes("accounting", LISTED.topicSlug), false);
  assert.equal(hasFullNotes(LISTED.courseSlug, UNLISTED.topicSlug), false);
  assert.equal(hasFullNotes("", ""), false);
});

/* ---------- what a visitor receives ---------- */

check("3. a listed topic returns its complete notes", () => {
  const topic = fields(LISTED);
  assert.equal(topic.fullNotes, true);
  assert.equal(topic.notes, NOTES.trim());
  assert.ok(topic.notes.length > 2000, "the whole notes, not an opening");
  assert.ok(topic.notes.includes("Unfreeze, change, refreeze."));
  assert.ok(topic.notes.trim().endsWith("refreeze."), "nothing is cut from the end");
});

check("4. an unlisted topic returns no more than the extract", () => {
  const topic = fields(UNLISTED);
  assert.equal(topic.fullNotes, false);
  assert.equal("notes" in topic, false, "the full text is not in the result at all");
  assert.equal(topic.sample, sampleExcerpt(NOTES));
  assert.ok(topic.sample.length <= 1200);
  assert.ok(topic.sample.length < NOTES.length);
  assert.ok(topic.sample.trimEnd().endsWith("…"), "the extract is visibly cut");
});

check("5. a listed topic that is not published returns nothing", () => {
  for (const status of ["draft_created", "awaiting_verification", "verified", "not_researched", undefined]) {
    assert.equal(fields(LISTED, { status }), null, `status ${status} must stay hidden`);
  }
});

check("6. no lesson, question or flashcard field is in the result", () => {
  const topic = fields(LISTED);
  const serialised = JSON.stringify(topic);
  for (const key of ["lessons", "check", "questions", "flashcards", "understand", "answer"]) {
    assert.equal(key in topic, false, `${key} must not be returned`);
  }
  for (const secret of ["SECRET LESSON TEACHING", "SECRET CHECK", "SECRET TOPIC CHECK", "SECRET QUESTION", "SECRET ANSWER", "SECRET CARD"]) {
    assert.equal(serialised.includes(secret), false, `${secret} must not be returned`);
  }
  assert.equal(serialised.includes("topic-record-id"), false, "record ids stay on the server");
});

check("7. the public fields a preview needs are still all there", () => {
  const topic = fields(LISTED);
  assert.deepEqual(
    Object.keys(topic).sort(),
    [
      "component",
      "examTips",
      "fullNotes",
      "keyTerms",
      "lastVerified",
      "minutes",
      "notes",
      "objectives",
      "slug",
      "specRef",
      "summary",
      "title",
    ].sort(),
  );
});

/* ---------- the wiring that has to stay in place ---------- */

check("8. the server builds preview topics only through the whitelisting function", () => {
  const source = read("src/lib/preview-fns.js");
  assert.ok(source.includes("previewTopicFields(record"), "the handler uses the whitelisting function");
  assert.equal(source.includes("record.notes"), false, "no handler reads the notes directly");
});

check("9. the page shows the full-notes wording only for a trial topic", () => {
  const source = read("src/routes/_site/topics.$courseSlug.$topicSlug.jsx");
  for (const text of [
    "The full explanation",
    "A sample of the explanation",
    "Our teaching notes",
    "Extract from our notes",
    "These are the full teaching notes for this topic.",
  ]) {
    assert.ok(source.includes(text), `the page keeps the wording: ${text}`);
  }
  assert.ok(source.includes("topic.fullNotes ? topic.notes : topic.sample"), "the page renders the full notes when present");
  assert.ok(source.includes("overflow-x-auto"), "wide tables still scroll on a phone");
});

console.log(failures ? `\n${failures} check(s) failed` : "\nAll checks passed");
process.exit(failures ? 1 : 0);