/** Dashboard rules: dates, streaks, specialisms, completion and recommendations. */
import assert from "node:assert/strict";
import { mock } from "node:test";
import { addDaysISO, currentStreak, todayISO } from "@/lib/study";
import { filterBySpecialism } from "@/lib/specialisms";
import { lessonCompletion } from "@/lib/lessons";
import { buildNextSteps } from "@/lib/nextSteps";
import { buildWeekPlan } from "@/lib/plan";

const check = (name, fn) => {
  fn();
  console.log(`PASS  ${name}`);
};

const lesson = (key) => ({ key, title: key, minutes: 5 });
const topics = [1, 2, 3, 4, 5].map((i) => ({
  id: `t${i}`,
  title: `T${i}`,
  specification_id: "s",
  sort_order: i,
  component_name: i === 4 ? "Business support" : i === 5 ? "Team leadership" : "Core",
  lessons: [lesson("l1"), lesson("l2")],
}));
const specs = [{ id: "s", occupational_specialisms: ["Business support", "Team leadership"] }];
const enrolment = (extra) => [{ id: "e", specification_id: "s", subject_name: "M", ...extra }];
const ids = (list) => list.map((t) => t.id).join();
const steps = (extra) => buildNextSteps({ enrolments: enrolment(), topics, progress: [], lessonRows: [], ...extra });

check("a UK study day ends at UK midnight in summer time", () => {
  mock.timers.enable({ apis: ["Date"], now: new Date("2027-06-30T23:30:00Z") });
  assert.equal(todayISO(), "2027-07-01");
  assert.equal(addDaysISO(-1), "2027-06-30");
  mock.timers.reset();
});

check("a streak shows only while it is alive", () => {
  assert.equal(currentStreak({ streak_count: 4, last_study_date: todayISO() }), 4);
  assert.equal(currentStreak({ streak_count: 4, last_study_date: addDaysISO(-1) }), 4);
  assert.equal(currentStreak({ streak_count: 4, last_study_date: addDaysISO(-2) }), 0);
  assert.equal(currentStreak(null), 0);
});

check("only the core and the chosen specialism count", () => {
  assert.equal(ids(filterBySpecialism(topics, specs, enrolment({ occupational_specialism: "Team leadership" }))), "t1,t2,t3,t5");
  assert.equal(ids(filterBySpecialism(topics, specs, enrolment())), "t1,t2,t3");
});

check("a topic is complete only when every lesson is, and duplicates count once", () => {
  const done = { lesson_key: "l1", status: "completed" };
  assert.deepEqual(lessonCompletion(topics[0], [done, done, { lesson_key: "l2", status: "in_progress" }]), { done: 1, total: 2, percent: 50 });
  assert.equal(lessonCompletion(topics[0], [done, { lesson_key: "l2", status: "completed" }]).percent, 100);
});

check("a new student is sent to the first lesson, a returning one to the next unfinished lesson", () => {
  assert.deepEqual(steps({})[0].link.params, { topicId: "t1", lessonKey: "l1" });
  const back = steps({
    enrolments: enrolment({ last_topic_id: "t2", last_activity_date: todayISO() }),
    progress: [{ topic_id: "t2", status: "learning", last_studied: todayISO() }],
    lessonRows: [{ topic_id: "t2", lesson_key: "l1", status: "completed" }],
  });
  assert.deepEqual(back[0].link.params, { topicId: "t2", lessonKey: "l2" });
  assert.equal(new Set(back.map((s) => s.topic.id)).size, back.length);
});

check("weekly suggestions start on the Monday shown, in summer too", () => {
  const plan = buildWeekPlan({ enrolments: enrolment(), topics, progress: [], weekStart: "2027-06-28" });
  assert.equal(plan[0].plan_date, "2027-06-28");
});