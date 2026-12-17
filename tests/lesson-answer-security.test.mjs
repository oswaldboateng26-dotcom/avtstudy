/**
 * Security tests for the lesson knowledge check and its answer store.
 *
 * Run with:
 *   npx esbuild tests/lesson-answer-security.test.mjs --bundle --platform=node --format=esm --alias:@=./src --outfile=/tmp/lesson-answer-security.test.mjs && node /tmp/lesson-answer-security.test.mjs
 *
 * The point of these tests is the delivery boundary: what leaves the server, and
 * what can come back. Nothing here needs a database or a network call.
 */
import fs from "node:fs";
import path from "node:path";
import { markCheckItem, practiseActivityAt, toPublicTopic } from "@/lib/lessonLogic";
import { answerRecordKey, buildAnswerRows, practiseShapePreserved, stripPractiseAnswers, stripTopicLessons } from "@/lib/lessonAnswers.server";
import { lessonCompletion, lessonList } from "@/lib/lessons";

let failures = 0;
function check(label, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  if (!ok) failures++;
  console.log(
    `${ok ? "PASS" : "FAIL"}  ${label}` +
      (ok ? "" : `\n        expected ${JSON.stringify(expected)}\n        actual   ${JSON.stringify(actual)}`),
  );
}

const MODEL_ANSWER = "A sole trader is personally liable for every business debt.";
const FEEDBACK_ONE = "Shareholders lose only the capital they invested.";
const FEEDBACK_TWO = "General partners carry unlimited liability.";
const GUIDANCE = "SECRET-MARKING-GUIDANCE";

const lesson = {
  key: "l1",
  title: "The business environment",
  objective: "Compare legal forms.",
  minutes: 12,
  understand: "Teaching text the student may read.",
  example: "A worked example.",
  recap: ["Sole traders are personally liable.", "Companies are separate legal persons."],
  practise: `## Activity 1 — Liability\n\nExplain what unlimited liability means for a sole trader.\n\n**Model answer**\n\n${MODEL_ANSWER}\n\n## Activity 2 — Reporting\n\nWho files accounts publicly?\n\n**Model answer**\n\nA limited company files at Companies House.\n\n## Activity 3 — Discussion\n\nWhich form suits a growing firm?`,
  check: [
    {
      prompt: "Which form gives its owners limited liability?",
      options: ["Sole trader", "Private limited company", "Partnership"],
      answer: "Private limited company",
      feedback: FEEDBACK_ONE,
    },
    {
      prompt: "Who carries unlimited liability in a partnership?",
      options: ["No one", "General partners"],
      answer: "General partners",
      feedback: FEEDBACK_TWO,
      why: GUIDANCE,
    },
  ],
  markingGuidance: GUIDANCE,
};

const lesson2 = { ...lesson, key: "l2", title: "Stakeholders", check: [] };

const rawTopic = {
  id: "topic_0001",
  title: "The business environment",
  summary: "Legal forms and sectors.",
  notes: "Teaching notes.",
  specification_id: "spec_0001",
  component_name: "Core component",
  spec_ref: "Core 1",
  status: "published",
  estimated_minutes: 45,
  learning_objectives: ["Compare forms"],
  key_terms: ["Limited liability"],
  misconceptions: ["Profit and cash are the same"],
  exam_tips: ["Name the form before you analyse"],
  lessons: [lesson, lesson2],
  answer_key: GUIDANCE,
  internal_review: { notes: GUIDANCE },
  created_by_id: "user_admin",
};

/* ---------- 1. the migration produces one row per answer ---------- */

const rows = buildAnswerRows(rawTopic);
// l1 has two checks, and two of its three activities carry a model answer. l2
// repeats the practise text but has no check questions.
check("one row per check question and model answer", rows.length, 6);
check("row kinds and positions", rows.map((r) => `${r.lesson_key}:${r.kind}:${r.position}`), [
  "l1:check:0",
  "l1:check:1",
  "l1:practise:0",
  "l1:practise:1",
  "l2:practise:0",
  "l2:practise:1",
]);
check("the key is stable and unique per answer", answerRecordKey("topic_0001", "l1", "check", 0), "topic_0001:l1:check:0");
check("keys are unique across the topic", new Set(rows.map((r) => r.record_key)).size, rows.length);
check("the correct option is carried over", rows[1].answer, "General partners");
check("the explanation is carried over", rows[1].feedback, FEEDBACK_TWO);
check("the model answer is carried over", rows[2].answer, MODEL_ANSWER);

/* ---------- 2. stripping removes the answers and nothing else ---------- */

const stripped = stripTopicLessons(rawTopic.lessons);
const strippedTopic = { ...rawTopic, lessons: stripped };
const strippedJson = JSON.stringify(strippedTopic);

check("no answer field survives on the topic", strippedJson.includes(FEEDBACK_ONE) || strippedJson.includes(FEEDBACK_TWO), false);
check("no model answer text survives on the topic", strippedJson.includes(MODEL_ANSWER), false);
check("check items keep prompt and options only", Object.keys(stripped[0].check[0]).sort(), ["options", "prompt"]);
check("lesson teaching content is untouched", [stripped[0].understand, stripped[0].example, stripped[0].recap.length], ["Teaching text the student may read.", "A worked example.", 2]);
check("the activity tasks are untouched", stripped[0].practise.includes("Explain what unlimited liability means for a sole trader."), true);
check("the activity headings are untouched", stripped[0].practise.includes("## Activity 3 — Discussion"), true);
check("an activity without an answer is kept", stripped[0].practise.includes("Which form suits a growing firm?"), true);
check("stripping does not change how activities split", practiseShapePreserved(rawTopic.lessons[0]), true);
check("stripping is stable when run twice", stripPractiseAnswers(stripPractiseAnswers(lesson.practise)), stripPractiseAnswers(lesson.practise));

/* ---------- 3. re-running the migration creates nothing ---------- */

check("a stripped topic yields no rows", buildAnswerRows(strippedTopic).length, 0);
check("nothing is deleted by a re-run", rows.length, 6);

/* ---------- 4. the delivered topic carries no answers ---------- */

const answerSets = { l1: new Set(["practise:0", "practise:1"]) };
const dto = toPublicTopic(strippedTopic, answerSets);
const serialised = JSON.stringify(dto);

check("topic DTO keeps the teaching content", [dto.title, dto.notes, dto.lessons.length], ["The business environment", "Teaching notes.", 2]);
check("topic DTO keeps every lesson key and title", dto.lessons.map((l) => [l.key, l.title]), [
  ["l1", "The business environment"],
  ["l2", "Stakeholders"],
]);
check("no model answer text is delivered", serialised.includes(MODEL_ANSWER), false);
check("no feedback text is delivered", [serialised.includes(FEEDBACK_ONE), serialised.includes(FEEDBACK_TWO)], [false, false]);
check("no unapproved field is delivered", serialised.includes(GUIDANCE), false);

/** Every key name that appears anywhere in a delivered object. */
function keysOf(value, found = new Set()) {
  if (Array.isArray(value)) {
    value.forEach((item) => keysOf(item, found));
  } else if (value && typeof value === "object") {
    for (const [key, inner] of Object.entries(value)) {
      found.add(key);
      keysOf(inner, found);
    }
  }
  return found;
}

const deliveredKeys = [...keysOf(dto)];
const forbidden = ["answer", "feedback", "why", "markingGuidance", "answer_key", "internal_review", "created_by_id", "check_total", "record_key"];
check("no answer-bearing key name survives", forbidden.filter((k) => deliveredKeys.includes(k)), []);

/* ---------- 5. a topic that was never migrated still cannot leak ---------- */

const unmigrated = toPublicTopic(rawTopic, undefined);
check("an unstripped topic is sanitised on the way out", JSON.stringify(unmigrated).includes(MODEL_ANSWER), false);
check("an unstripped topic keeps its check prompts", unmigrated.lessons[0].check[0].prompt.length > 0, true);

/* ---------- 6. only the existence of an answer is delivered ---------- */

check("practise activities are split server-side", dto.lessons[0].practise.length, 3);
check("a practise activity carries title, task and a flag", Object.keys(dto.lessons[0].practise[0]).sort(), ["hasAnswer", "task", "title"]);
check("the flag follows the stored answers", dto.lessons[0].practise.map((a) => a.hasAnswer), [true, true, false]);
check("a lesson with no stored answers reports none", dto.lessons[1].practise.map((a) => a.hasAnswer), [false, false, false]);
check("the task text is delivered", dto.lessons[0].practise[0].task.includes("unlimited liability"), true);

/* ---------- 7. marking is accurate and uses the stored answer ---------- */

const stored = { answer: "Private limited company", feedback: FEEDBACK_ONE };

check("the stored correct option marks correct", markCheckItem(stripped[0], 0, 1, stored), {
  ok: true,
  correct: true,
  answer: "Private limited company",
  feedback: FEEDBACK_ONE,
});
check("a wrong option marks incorrect", markCheckItem(stripped[0], 0, 0, stored), {
  ok: true,
  correct: false,
  answer: "Private limited company",
  feedback: FEEDBACK_ONE,
});
check("the second question marks on its own answer", markCheckItem(stripped[0], 1, 1, { answer: "General partners", feedback: FEEDBACK_TWO }).correct, true);
check("the second question rejects the wrong option", markCheckItem(stripped[0], 1, 0, { answer: "General partners", feedback: FEEDBACK_TWO }).correct, false);
check("a question with no stored answer cannot be marked", markCheckItem(stripped[0], 0, 1, null), { ok: false, reason: "missing_answer" });

/* ---------- 8. a claimed answer or mark is ignored ---------- */

check("extra claimed fields change nothing", markCheckItem(stripped[0], 0, 0, { answer: "Private limited company", feedback: FEEDBACK_ONE, correct: true }), {
  ok: true,
  correct: false,
  answer: "Private limited company",
  feedback: FEEDBACK_ONE,
});
check("a claimed mark cannot turn a wrong answer right", markCheckItem(stripped[0], 0, 0, { answer: "Private limited company", correct: true, claimed: "Sole trader" }).correct, false);

/* ---------- 9. invalid questions and malformed answers are rejected ---------- */

const rejected = [
  ["an index past the end", markCheckItem(stripped[0], 2, 0, stored)],
  ["a negative index", markCheckItem(stripped[0], -1, 0, stored)],
  ["a fractional index", markCheckItem(stripped[0], 0.5, 0, stored)],
  ["a string index", markCheckItem(stripped[0], "0", 0, stored)],
  ["a choice past the options", markCheckItem(stripped[0], 0, 3, stored)],
  ["a negative choice", markCheckItem(stripped[0], 0, -1, stored)],
  ["a string choice", markCheckItem(stripped[0], 0, "1", stored)],
  ["a lesson with no check", markCheckItem({ ...stripped[0], check: undefined }, 0, 0, stored)],
  ["a missing lesson", markCheckItem(null, 0, 0, stored)],
];
check(
  "every malformed request is refused",
  rejected.map(([, result]) => result.ok),
  rejected.map(() => false),
);

check("an activity past the end is refused", practiseActivityAt(stripped[0], 3).ok, false);
check("a malformed activity index is refused", practiseActivityAt(stripped[0], "0").ok, false);
check("a real activity is accepted", practiseActivityAt(stripped[0], 2).ok, true);

/* ---------- 10. lesson progress still works on the sanitised shape ---------- */

const progressRows = [
  { lesson_key: "l1", status: "completed", check_score: 2, check_total: 2 },
  { lesson_key: "l2", status: "in_progress" },
];
check("the sanitised topic still lists lessons in order", lessonList(dto).map((l) => l.key), ["l1", "l2"]);
check("completion is unchanged by sanitising", lessonCompletion(dto, progressRows), lessonCompletion(rawTopic, progressRows));
check("completion counts the finished lesson", lessonCompletion(dto, progressRows), { done: 1, total: 2, percent: 50 });

/* ---------- 11. the entity and its rules ---------- */

const root = process.env.APP_ROOT || process.cwd();
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");

function readEntity(name) {
  const raw = read(`base44/entities/${name}.jsonc`);
  const withoutComments = raw.split("\n").filter((line) => !line.trim().startsWith("//")).join("\n");
  return JSON.parse(withoutComments.replace(/,(\s*[}\]])/g, "$1"));
}

const entity = readEntity("LessonAnswer");
const adminOnly = { user_condition: { role: "admin" } };

check("the answer store exists", entity.name, "LessonAnswer");
check("every operation on the answer store is admin-only", ["create", "read", "update", "delete"].map((op) => entity.rls?.[op]), [
  adminOnly,
  adminOnly,
  adminOnly,
  adminOnly,
]);
check("the answer store keeps the answer fields", Object.keys(entity.properties).filter((k) => ["answer", "feedback", "record_key", "topic_id", "lesson_key", "kind", "position"].includes(k)).sort(), [
  "answer",
  "feedback",
  "kind",
  "lesson_key",
  "position",
  "record_key",
  "topic_id",
]);
check("an answer row cannot be written without its link", entity.required.filter((k) => ["record_key", "topic_id", "lesson_key", "kind", "position", "answer"].includes(k)).sort(), [
  "answer",
  "kind",
  "lesson_key",
  "position",
  "record_key",
  "topic_id",
]);

/* ---------- 12. the endpoints are authenticated ---------- */

const lessonFns = read("src/lib/lesson-fns.js");
const endpoints = (lessonFns.match(/export const \w+ = createServerFn/g) || []).length;
const guarded = (lessonFns.match(/\.middleware\(\[requireUser\]\)/g) || []).length;
check("every lesson endpoint is defined", endpoints, 3);
check("every lesson endpoint requires a signed-in student", guarded, endpoints);

/* ---------- 13. no client code queries the answer store ---------- */

const clientFiles = [];
(function walk(dir) {
  for (const entry of fs.readdirSync(path.join(root, dir), { withFileTypes: true })) {
    const rel = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(rel);
    else if (/\.(jsx?|mjs)$/.test(entry.name)) clientFiles.push(rel);
  }
})("src");

const serverOnly = new Set([
  path.join("src", "lib", "lesson-fns.js"),
  path.join("src", "lib", "lessonAnswers.server.js"),
]);
const readers = clientFiles.filter(
  (file) =>
    !serverOnly.has(file) &&
    !file.endsWith(".server.js") &&
    !file.includes(`${path.sep}tests${path.sep}`) &&
    /entities\.LessonAnswer/.test(read(file)),
);
check("only server code queries the answer store", readers, []);

/* ---------- 14. no student screen reads a hidden answer ---------- */

const checkComponent = read("src/components/app/LessonCheck.jsx");
const practiseComponent = read("src/components/app/LessonPractise.jsx");
const lessonRoute = read("src/routes/_authed/lesson.$topicId.$lessonKey.jsx");
const topicRoute = read("src/routes/_authed/topics.$topicId.jsx");
const gate = read("src/components/app/CourseGate.jsx");

check("the check component asks the server", checkComponent.includes("checkLessonQuestion"), true);
check("the check component never reads a question's own answer", /q\.answer|question\.answer/.test(checkComponent), false);
check("the check component shows only the server's answer", checkComponent.includes("marked.answer"), true);

check("the practise component asks the server", practiseComponent.includes("revealPractise"), true);
check("the practise component never reads an answer from the props", /activity\.answer/.test(practiseComponent), false);
check("the practise component no longer splits answers in the browser", practiseComponent.includes("splitPractise"), false);

check("the lesson route no longer fetches the raw topic", lessonRoute.includes("entities.Topic.get("), false);
check("the topic route no longer fetches the raw topic", topicRoute.includes("entities.Topic.get("), false);
check("the course gate no longer fetches the raw topic", gate.includes("entities.Topic.get("), false);
check("the lesson route reads the sanitised topic", lessonRoute.includes("fetchTopic"), true);

/* ---------- result ---------- */

console.log(failures ? `\n${failures} failing` : "\nall lesson-answer security tests passed");
process.exit(failures ? 1 : 0);