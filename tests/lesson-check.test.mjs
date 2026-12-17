/**
 * Security tests for the lesson knowledge check.
 *
 * Run with:
 *   npx esbuild tests/lesson-check.test.mjs --bundle --platform=node --format=esm --alias:@=./src --outfile=/tmp/lesson-check.test.mjs && node /tmp/lesson-check.test.mjs
 *
 * The point of these tests is the delivery boundary: what leaves the server, and
 * what can come back. Nothing here needs a database or a network call.
 */
import fs from "node:fs";
import path from "node:path";
import { markCheckItem, practiseAnswerAt, toPublicLesson, toPublicTopic } from "@/lib/lessonLogic";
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
  practise: `## Activity 1 — Liability\n\nExplain what unlimited liability means for a sole trader.\n\n**Model answer**\n\n${MODEL_ANSWER}`,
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
  // A field an author might add later. It must not travel by default.
  markingGuidance: GUIDANCE,
};

const lesson2 = { ...lesson, key: "l2", title: "Stakeholders", check: [] };

const topic = {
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
  // Fields that must never be delivered.
  answer_key: GUIDANCE,
  internal_review: { notes: GUIDANCE },
  created_by_id: "user_admin",
};

/* ---------- 1. the public topic DTO carries no answers ---------- */

const dto = toPublicTopic(topic);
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
const forbidden = ["answer", "feedback", "why", "markingGuidance", "answer_key", "internal_review", "created_by_id", "check_total"];
check("no answer-bearing key name survives", forbidden.filter((k) => deliveredKeys.includes(k)), []);

/* ---------- 2. future fields cannot leak by default ---------- */

const extended = toPublicTopic({
  ...topic,
  brandNewField: GUIDANCE,
  lessons: [{ ...lesson, answerKey: GUIDANCE, check: [{ ...lesson.check[0], correct: GUIDANCE }] }],
});
check("a new top-level field is dropped", JSON.stringify(extended).includes(GUIDANCE), false);
check("a new lesson field is dropped", "brandNewField" in extended, false);
check("a new check field is dropped", "correct" in extended.lessons[0].check[0], false);
check("a check item keeps only prompt and options", Object.keys(extended.lessons[0].check[0]).sort(), ["options", "prompt"]);

/* ---------- 3. practise activities ship without their answers ---------- */

check("practise activities are split server-side", dto.lessons[0].practise.length, 1);
check("a practise activity carries title, task and a flag", Object.keys(dto.lessons[0].practise[0]).sort(), ["hasAnswer", "task", "title"]);
check("the flag records that an answer exists", dto.lessons[0].practise[0].hasAnswer, true);
check("the task text is delivered", dto.lessons[0].practise[0].task.includes("unlimited liability"), true);

/* ---------- 4. marking is accurate and uses the stored answer ---------- */

check("the stored correct option marks correct", markCheckItem(lesson, 0, 1), {
  ok: true,
  correct: true,
  answer: "Private limited company",
  feedback: FEEDBACK_ONE,
});
check("a wrong option marks incorrect", markCheckItem(lesson, 0, 0), {
  ok: true,
  correct: false,
  answer: "Private limited company",
  feedback: FEEDBACK_ONE,
});
check("the second question marks on its own answer", markCheckItem(lesson, 1, 1).correct, true);
check("the second question rejects the wrong option", markCheckItem(lesson, 1, 0).correct, false);

/* ---------- 5. a claimed answer or mark is ignored ---------- */

check("extra claimed fields change nothing", markCheckItem(lesson, 0, 0, { correct: true, answer: "Sole trader" }), {
  ok: true,
  correct: false,
  answer: "Private limited company",
  feedback: FEEDBACK_ONE,
});
check("a claimed mark cannot turn a wrong answer right", markCheckItem({ ...lesson, check: [{ ...lesson.check[0], correct: true }] }, 0, 0).correct, false);

/* ---------- 6. invalid questions and malformed answers are rejected ---------- */

const rejected = [
  ["an index past the end", markCheckItem(lesson, 2, 0)],
  ["a negative index", markCheckItem(lesson, -1, 0)],
  ["a fractional index", markCheckItem(lesson, 0.5, 0)],
  ["a string index", markCheckItem(lesson, "0", 0)],
  ["a choice past the options", markCheckItem(lesson, 0, 3)],
  ["a negative choice", markCheckItem(lesson, 0, -1)],
  ["a string choice", markCheckItem(lesson, 0, "1")],
  ["a lesson with no check", markCheckItem({ ...lesson, check: undefined }, 0, 0)],
  ["a missing lesson", markCheckItem(null, 0, 0)],
];
check(
  "every malformed request is refused",
  rejected.map(([, result]) => result.ok),
  rejected.map(() => false),
);

check("an activity past the end is refused", practiseAnswerAt(lesson, 1).ok, false);
check("a malformed activity index is refused", practiseAnswerAt(lesson, "0").ok, false);
check("the model answer is available server-side", practiseAnswerAt(lesson, 0), { ok: true, answer: MODEL_ANSWER });

/* ---------- 7. lesson progress still works on the sanitised shape ---------- */

const rows = [
  { lesson_key: "l1", status: "completed", check_score: 2, check_total: 2 },
  { lesson_key: "l2", status: "in_progress" },
];
check("the sanitised topic still lists lessons in order", lessonList(dto).map((l) => l.key), ["l1", "l2"]);
check("completion is unchanged by sanitising", lessonCompletion(dto, rows), lessonCompletion(topic, rows));
check("completion counts the finished lesson", lessonCompletion(dto, rows), { done: 1, total: 2, percent: 50 });

/* ---------- 8. the endpoints are authenticated ---------- */

const root = process.env.APP_ROOT || process.cwd();
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");

const lessonFns = read("src/lib/lesson-fns.js");
const exports = (lessonFns.match(/export const \w+ = createServerFn/g) || []).length;
const guarded = (lessonFns.match(/\.middleware\(\[requireUser\]\)/g) || []).length;
check("every lesson endpoint is defined", exports, 3);
check("every lesson endpoint requires a signed-in student", guarded, exports);

/* ---------- 9. no student-facing component reads a hidden answer ---------- */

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

console.log(failures ? `\n${failures} failing` : "\nall lesson-check security tests passed");
process.exit(failures ? 1 : 0);