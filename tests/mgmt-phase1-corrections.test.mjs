import assert from "node:assert/strict";
import { coreMeta, coreTopics } from "../src/lib/content/tlevel-management/core.js";
import { coreTopics2 } from "../src/lib/content/tlevel-management/core2.js";
import { coreTopics3 } from "../src/lib/content/tlevel-management/finance.js";
import { specialismTopics } from "../src/lib/content/tlevel-management/specialisms.js";
import { lessonsByRef } from "../src/lib/content/tlevel-management/lessons.js";
import { peopleLessons } from "../src/lib/content/tlevel-management/lessons-core-people.js";
import { coreCriteria } from "../src/lib/content/tlevel-management/criteria.js";
import { PHASE1_CORRECTIONS } from "../src/lib/content/tlevel-management/corrections-phase1.js";
import { planCorrections, runCorrections, validateCorrections } from "../src/lib/contentCorrections.js";

let failed = 0;
const check = async (name, fn) => {
  try {
    await fn();
    console.log(`PASS  ${name}`);
  } catch (error) {
    failed += 1;
    console.log(`FAIL  ${name}\n      ${error.message}`);
  }
};

const strings = (value) =>
  typeof value === "string" ? [value] : Array.isArray(value) ? value.flatMap(strings) : value && typeof value === "object" ? Object.values(value).flatMap(strings) : [];

const allTopics = [...coreTopics, ...coreTopics2, ...coreTopics3, ...specialismTopics];
const topic = (ref) => allTopics.find((t) => t.ref === ref);
const lessonsFor = (ref) => lessonsByRef[ref] || peopleLessons[ref] || [];
const topicText = (ref) => strings([topic(ref), lessonsFor(ref)]).join("\n");
const everything = strings([coreMeta, allTopics, lessonsByRef, peopleLessons]);
const allText = everything.join("\n");

console.log("— source content: phase 1 corrections —");

await check("every correction's old text is gone from the source and its new text is present", () => {
  for (const c of PHASE1_CORRECTIONS) {
    const stale = c.exact ? everything.some((s) => s === c.find) : allText.includes(c.find);
    assert.ok(!stale, `${c.id}: old text still in source`);
    // The description was rewritten again after phase 1; its current wording has its own check below.
    if (c.id === "spec-content-note") continue;
    const fixed = c.exact ? everything.some((s) => s === c.replace) : allText.includes(c.replace);
    assert.ok(fixed, `${c.id}: corrected text missing from source`);
  }
});

await check("finance teaches £2,760 against £2,400 as £360 adverse, with no £276 answer", () => {
  const finance = topicText("Core — Finance for business managers");
  assert.ok(finance.includes("£2,760 − £2,400 = £360"));
  assert.ok(finance.includes("£360 adverse"));
  assert.ok(!allText.includes("£276"), "a £276 figure remains");
  assert.ok(!/check: the overspend/i.test(allText), "editorial correction note remains");
  const card = topic("Core — Finance for business managers").cards.find((c) => c.front.includes("£2,760"));
  assert.equal(card.back, "£360 adverse (15% over budget).");
});

await check("capital charged as a running cost overstates running costs and understates that year's profit", () => {
  const finance = topicText("Core — Finance for business managers");
  assert.ok(finance.includes("that year's running costs are overstated and its reported profit is understated"));
  assert.ok(!/understates the year's true running cost/.test(allText));
  assert.ok(!/running cost[^.]*overstates the profit/.test(allText));
});

await check("SMART is specific, measurable, achievable, relevant and time-bound", () => {
  assert.ok(topicText("Business Context 1").includes("**SMART**: specific, measurable, achievable, relevant and time-bound"));
  assert.ok(!/measurable, measurable/i.test(allText));
});

await check("limited liability and company ownership are explained accurately", () => {
  const bc1 = topicText("Business Context 1");
  assert.ok(bc1.includes("can lose only what they paid, or agreed to pay, for their shares"));
  assert.ok(bc1.includes("*unlimited* liability"));
  assert.ok(bc1.includes("ownership and control are not separated in practice"));
  for (const wrong of ["deems insolvent", "unlimited* liable", "separates ownership from control", "Ownership and control become separate"]) {
    assert.ok(!allText.includes(wrong), `still says: ${wrong}`);
  }
});

await check("TIMWOODS names eight wastes consistently across notes, objectives and cards", () => {
  const bi = topic("BI 1.1");
  assert.ok(bi.notes.includes("## The eight wastes (TIMWOODS)"));
  assert.ok(bi.objectives.some((o) => o.includes("TIMWOODS")));
  const card = bi.cards.find((c) => /TIMWOOD/.test(c.front));
  assert.equal(card.front, "What does TIMWOODS stand for?");
  assert.equal(card.back.split(",").length, 8, "the card should list eight wastes");
  // TIMWOOD (no S) may appear only where the text explains the original seven.
  for (const s of everything) {
    for (const m of s.matchAll(/TIMWOOD(?!S)/g)) {
      assert.ok(/seven wastes \(TIMWOOD\)/.test(s.slice(Math.max(0, m.index - 20), m.index + 9)), `bare TIMWOOD in: ${s.slice(0, 80)}`);
    }
  }
});

await check("Quality Compliance 1 uses the specification's PDSA and explains PDCA as the same cycle", () => {
  const qc = topicText("Quality Compliance 1");
  assert.ok(qc.includes("Plan, Do, Study, Act"));
  assert.ok(qc.includes("same four-stage cycle"));
  assert.ok(!/\bIn PDCA\b|each PDCA stage|PDCA \(Deming\)|^PDCA:/m.test(qc));
});

await check("the course description names the seven verified sections and claims no full coverage", () => {
  assert.ok(!/nine topics|four core content areas/.test(coreMeta.contentNote));
  const sections = [...new Set(coreCriteria.map((c) => c.section_name))];
  assert.equal(sections.length, 7);
  for (const name of sections) assert.ok(coreMeta.contentNote.includes(name), `missing section: ${name}`);
  assert.ok(coreMeta.contentNote.includes("not every one of those lessons is open to students yet"));
  assert.ok(coreMeta.contentNote.includes("not an awarding-body endorsement"));
});

console.log("— targeted update: safety and idempotence —");

const SPEC = "spec_8715";
const OTHER = "spec_other";
const CORR = [
  { id: "a", topicRef: "Finance", expect: 1, find: "= £276.", replace: "= £360." },
  { id: "b", topicRef: "BI", entities: ["Flashcard"], exact: true, expect: 1, find: "What does TIMWOOD stand for?", replace: "What does TIMWOODS stand for?" },
  { id: "c", topicRef: "BC1", expect: 2, find: "separates ownership from control", replace: "keeps ownership and control with the board" },
  { id: "d", scope: "specification", exact: true, expect: 1, find: "nine topics", replace: "seven sections" },
];

function fixture() {
  return {
    topics: [
      { id: "t-fin", specification_id: SPEC, spec_ref: "Finance", status: "published", last_verified: "2026-12-07", notes: "Variance = £276." },
      { id: "t-bi", specification_id: SPEC, spec_ref: "BI", status: "published", notes: "Wastes." },
      { id: "t-bc1", specification_id: SPEC, spec_ref: "BC1", status: "published", lessons: [{ key: "l1", check: [{ prompt: "Q?" }] }], notes: "x" },
      { id: "t-p3", specification_id: SPEC, spec_ref: "People 3", status: "draft_created", notes: "separates ownership from control" },
      { id: "t-other", specification_id: OTHER, spec_ref: "Finance", status: "published", notes: "Variance = £276." },
    ],
    flashcards: [
      { id: "f1", topic_id: "t-bi", front: "What does TIMWOOD stand for?", back: "Eight wastes", is_custom: false },
      { id: "f2", topic_id: "t-bi", front: "What does TIMWOOD stand for?", back: "My own card", is_custom: true },
      { id: "f3", topic_id: "t-other", front: "What does TIMWOOD stand for?", back: "Other course" },
    ],
    questions: [{ id: "q1", topic_id: "t-bc1", prompt: "Q?", explanation: "Incorporation separates ownership from control." }],
    lessonAnswers: [{ id: "a1", topic_id: "t-bc1", kind: "check", position: 0, answer: "B", feedback: "It separates ownership from control." }],
    specification: { id: SPEC, content_note: "nine topics", verification_status: "published" },
  };
}

function makeStore(data) {
  const db = structuredClone(data);
  const writes = [];
  const table = { Topic: "topics", Flashcard: "flashcards", Question: "questions", LessonAnswer: "lessonAnswers" };
  return {
    db,
    writes,
    load: async () => structuredClone(db),
    update: async (entity, id, patch) => {
      writes.push({ entity, id, fields: Object.keys(patch) });
      if (entity === "Specification") return Object.assign(db.specification, patch);
      const row = db[table[entity]].find((r) => r.id === id);
      if (!row) throw new Error(`no ${entity} ${id}`);
      Object.assign(row, patch);
    },
    // No create or delete: any attempt would throw, proving none is made.
  };
}

const idsOf = (db) => JSON.stringify(["topics", "flashcards", "questions", "lessonAnswers"].map((k) => db[k].map((r) => r.id)));

await check("the real correction set is valid and every correction is idempotent by construction", () => {
  assert.ok(validateCorrections(PHASE1_CORRECTIONS));
  assert.throws(() => validateCorrections([{ id: "x", topicRef: "T", expect: 1, find: "TIMWOOD", replace: "TIMWOODS" }]));
});

await check("only the intended fields change; ids, counts, statuses and relationships are preserved", async () => {
  const store = makeStore(fixture());
  const before = structuredClone(store.db);
  const result = await runCorrections(store, SPEC, CORR);
  assert.equal(result.ok, true);
  assert.equal(idsOf(store.db), idsOf(before));
  assert.equal(store.db.topics.find((t) => t.id === "t-fin").notes, "Variance = £360.");
  assert.equal(store.db.topics.find((t) => t.id === "t-fin").status, "published");
  assert.equal(store.db.topics.find((t) => t.id === "t-fin").last_verified, "2026-12-07");
  assert.equal(store.db.flashcards.find((c) => c.id === "f1").front, "What does TIMWOODS stand for?");
  assert.equal(store.db.flashcards.find((c) => c.id === "f1").topic_id, "t-bi");
  assert.equal(store.db.questions[0].topic_id, "t-bc1");
  assert.equal(store.db.lessonAnswers[0].position, 0);
  assert.equal(store.db.specification.content_note, "seven sections");
  assert.equal(store.db.specification.verification_status, "published");
  assert.deepEqual(store.db.topics.find((t) => t.id === "t-bc1").lessons, before.topics.find((t) => t.id === "t-bc1").lessons);
});

await check("student cards, the draft People 3 topic and other qualifications are never touched", async () => {
  const store = makeStore(fixture());
  const before = structuredClone(store.db);
  await runCorrections(store, SPEC, CORR);
  assert.deepEqual(store.db.flashcards.find((c) => c.id === "f2"), before.flashcards.find((c) => c.id === "f2"));
  assert.deepEqual(store.db.flashcards.find((c) => c.id === "f3"), before.flashcards.find((c) => c.id === "f3"));
  assert.deepEqual(store.db.topics.find((t) => t.id === "t-p3"), before.topics.find((t) => t.id === "t-p3"));
  assert.deepEqual(store.db.topics.find((t) => t.id === "t-other"), before.topics.find((t) => t.id === "t-other"));
  assert.ok(!store.writes.some((w) => ["f2", "f3", "t-p3", "t-other"].includes(w.id)));
});

await check("repeating the update writes nothing and creates no duplicates", async () => {
  const store = makeStore(fixture());
  await runCorrections(store, SPEC, CORR);
  const snapshot = structuredClone(store.db);
  const writesBefore = store.writes.length;
  const second = await runCorrections(store, SPEC, CORR);
  assert.equal(second.ok, true);
  assert.equal(second.written, 0);
  assert.equal(store.writes.length, writesBefore);
  assert.deepEqual(store.db, snapshot);
  assert.ok(second.status.every((s) => s.state === "applied"));
});

await check("an unexpected match count blocks every write", async () => {
  const data = fixture();
  data.questions.push({ id: "q2", topic_id: "t-bc1", prompt: "Q2", explanation: "It separates ownership from control." });
  const store = makeStore(data);
  const result = await runCorrections(store, SPEC, CORR);
  assert.equal(result.ok, false);
  assert.equal(store.writes.length, 0);
  assert.equal(result.blocked[0].id, "c");
});

await check("text that is neither old nor corrected blocks every write", async () => {
  const data = fixture();
  data.specification.content_note = "something else entirely";
  const store = makeStore(data);
  const result = await runCorrections(store, SPEC, CORR);
  assert.equal(result.ok, false);
  assert.equal(store.writes.length, 0);
  assert.equal(planCorrections(data, SPEC, CORR).blocked[0].state, "unmatched");
});

if (failed) {
  console.log(`\n${failed} failed`);
  process.exit(1);
}
console.log("\nAll phase 1 correction tests passed");