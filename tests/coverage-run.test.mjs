import assert from "node:assert/strict";
import { RUN_FAILURE, runCoverageImport } from "../src/lib/coverageRun.js";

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

console.log("— coverage run: staging and promotion —");

const criterion = {
  ref: "1.2",
  section: 1,
  section_name: "Business Context",
  title: "Structure of organisations",
  range: ["functional", "divisional"],
  spec_version: "v1.5",
  requirement_type: "core_criterion",
};
const criteriaByRef = { "1.2": criterion };

const rows = (runId) => [
  {
    criterion_ref: "1.2",
    topic_ref: "Business Context 1",
    lesson_key: "l1",
    qualification_scope: "core",
    content_origin: "official",
    evidence_section: "understand",
    evidence: "Teaches functional structures",
    activity: "check",
    range_covered: ["functional", "divisional"],
    range_missing: [],
    spec_version: "v1.5",
    last_verified: "2026-12-18",
    run_id: runId,
  },
];

/** An in-memory stand-in for the two entities, with the platform's result shapes. */
function makeStore({ active = "", lockUntil = 0, stageFails = false, promoteBlocked = false } = {}) {
  const pointer = {
    id: "ptr",
    active_run_id: active,
    previous_run_id: "",
    lock_run_id: "",
    lock_until_ms: lockUntil,
  };
  const runs = new Map();
  const calls = { staged: 0, promoted: 0, released: 0 };
  let snapshot = null;

  return {
    pointer,
    runs,
    calls,
    setSnapshot(value) {
      snapshot = value;
    },
    async getPointer() {
      return { ...(snapshot || pointer) };
    },
    async claimLock({ runId, untilMs }) {
      if (pointer.lock_until_ms < Date.now()) {
        pointer.lock_run_id = runId;
        pointer.lock_until_ms = untilMs;
        return { updated: 1 };
      }
      return { updated: 0 };
    },
    async stageRows(batch) {
      calls.staged += 1;
      if (stageFails) throw new Error("write failed part way");
      runs.set(batch[0].run_id, batch);
      return batch;
    },
    async readStaged(runId) {
      return runs.get(runId) || [];
    },
    async promote({ expectedActive, runId }) {
      calls.promoted += 1;
      if (promoteBlocked) return { updated: 0 };
      if (pointer.active_run_id === expectedActive) {
        pointer.active_run_id = runId;
        pointer.previous_run_id = expectedActive;
        return { updated: 1 };
      }
      return { updated: 0 };
    },
    async releaseLock({ runId }) {
      calls.released += 1;
      if (pointer.lock_run_id === runId) {
        pointer.lock_run_id = "";
        pointer.lock_until_ms = 0;
      }
      return { updated: 1 };
    },
  };
}

await check("a successful run promotes and keeps the previous run", async () => {
  const store = makeStore({ active: "run_prev" });
  const result = await runCoverageImport({
    store,
    rows: rows("run_1"),
    criteriaByRef,
    runId: "run_1",
  });
  assert.equal(result.ok, true);
  assert.equal(result.promoted, true);
  assert.equal(result.previousRunId, "run_prev");
  assert.equal(store.pointer.active_run_id, "run_1");
  assert.equal(store.pointer.previous_run_id, "run_prev");
  assert.equal(store.calls.released, 1);
});

await check("a dry run validates and writes nothing", async () => {
  const store = makeStore({ active: "run_prev" });
  const result = await runCoverageImport({
    store,
    rows: rows("run_1"),
    criteriaByRef,
    runId: "run_1",
    dryRun: true,
  });
  assert.equal(result.ok, true);
  assert.equal(result.dryRun, true);
  assert.equal(store.calls.staged, 0);
  assert.equal(store.calls.promoted, 0);
  assert.equal(store.pointer.active_run_id, "run_prev");
});

await check("no seeded criteria refuses before any write", async () => {
  const store = makeStore();
  const result = await runCoverageImport({ store, rows: [], criteriaByRef: {}, runId: "run_1" });
  assert.equal(result.ok, false);
  assert.equal(result.code, RUN_FAILURE.NO_CRITERIA);
  assert.equal(store.calls.staged, 0);
});

await check("invalid rows refuse before any write", async () => {
  const store = makeStore({ active: "run_prev" });
  const bad = [{ ...rows("run_1")[0], range_covered: ["not in the range"] }];
  const result = await runCoverageImport({ store, rows: bad, criteriaByRef, runId: "run_1" });
  assert.equal(result.code, RUN_FAILURE.INVALID_ROWS);
  assert.equal(store.calls.staged, 0);
  assert.equal(store.pointer.active_run_id, "run_prev");
});

await check("failed staging leaves the previous active run intact", async () => {
  const store = makeStore({ active: "run_prev", stageFails: true });
  const result = await runCoverageImport({
    store,
    rows: rows("run_1"),
    criteriaByRef,
    runId: "run_1",
  });
  assert.equal(result.ok, false);
  assert.equal(result.code, RUN_FAILURE.STAGE_INCOMPLETE);
  assert.equal(store.pointer.active_run_id, "run_prev");
  assert.equal(store.calls.promoted, 0);
  assert.equal(store.calls.released, 1);
});

await check("failed promotion leaves the previous active run intact", async () => {
  const store = makeStore({ active: "run_prev", promoteBlocked: true });
  const result = await runCoverageImport({
    store,
    rows: rows("run_1"),
    criteriaByRef,
    runId: "run_1",
  });
  assert.equal(result.code, RUN_FAILURE.PROMOTION_CONFLICT);
  assert.equal(store.pointer.active_run_id, "run_prev");
  assert.equal(store.calls.released, 1);
});

await check("concurrent promotion: exactly one run wins", async () => {
  const store = makeStore({ active: "run_prev" });
  // Both runs read the pointer before either promotes: this is the real race,
  // not one run following another.
  store.setSnapshot({ ...store.pointer });

  const first = await runCoverageImport({ store, rows: rows("run_a"), criteriaByRef, runId: "run_a" });
  const second = await runCoverageImport({ store, rows: rows("run_b"), criteriaByRef, runId: "run_b" });

  // The second run's compare-and-set still expects run_prev, which is no longer
  // the active run, so it is discarded.
  assert.equal(first.ok, true);
  assert.equal(second.code, RUN_FAILURE.PROMOTION_CONFLICT);
  assert.equal(store.pointer.active_run_id, "run_a");
  assert.equal(store.pointer.previous_run_id, "run_prev");
});

await check("an expired lock is reclaimed", async () => {
  const store = makeStore({ active: "run_prev", lockUntil: Date.now() - 5000 });
  const result = await runCoverageImport({
    store,
    rows: rows("run_1"),
    criteriaByRef,
    runId: "run_1",
  });
  assert.equal(result.ok, true);
  assert.equal(store.pointer.active_run_id, "run_1");
});

await check("a held lock refuses without touching anything", async () => {
  const store = makeStore({ active: "run_prev", lockUntil: Date.now() + 60000 });
  const result = await runCoverageImport({
    store,
    rows: rows("run_1"),
    criteriaByRef,
    runId: "run_1",
  });
  assert.equal(result.code, RUN_FAILURE.LOCK_HELD);
  assert.equal(store.calls.staged, 0);
  assert.equal(store.pointer.active_run_id, "run_prev");
});

await check("a missing pointer refuses rather than creating one", async () => {
  const store = makeStore();
  store.getPointer = async () => null;
  const result = await runCoverageImport({
    store,
    rows: rows("run_1"),
    criteriaByRef,
    runId: "run_1",
  });
  assert.equal(result.code, RUN_FAILURE.NO_POINTER);
  assert.equal(store.calls.staged, 0);
});

await check("every failure leaves the previous run readable", async () => {
  const store = makeStore({ active: "run_prev", stageFails: true });
  await runCoverageImport({ store, rows: rows("run_1"), criteriaByRef, runId: "run_1" });
  // The active run id is unchanged, so a reader still resolves run_prev.
  assert.equal(store.pointer.active_run_id, "run_prev");
  assert.equal(store.pointer.lock_run_id, "");
});

console.log("— criteria without an explicit Range —");

// 3.3 and 5.1 print no Range statement, so their learning requirements are the
// coverage target set. Before this change the two of them made every run
// unpromotable, because "no canonical range" failed row validation.
const noRangeCriteria = {
  "3.3": {
    ref: "3.3",
    section: 3,
    section_name: "Quality and Compliance",
    title: "The role of regulatory bodies and inspections.",
    has_explicit_range: false,
    learning_requirements: ["regulatory bodies per industry", "the powers of regulators"],
    spec_version: "v1.5",
    requirement_type: "core_criterion",
  },
  "5.1": {
    ref: "5.1",
    section: 5,
    section_name: "Policies and Procedures",
    title: "How organisations develop policies and procedures and why.",
    has_explicit_range: false,
    learning_requirements: ["policy versus procedure", "how policies are approved"],
    spec_version: "v1.5",
    requirement_type: "core_criterion",
  },
};

const noRangeRows = (runId) =>
  ["3.3", "5.1"].map((ref) => ({
    criterion_ref: ref,
    topic_ref: `Topic ${ref}`,
    lesson_key: "l1",
    qualification_scope: "core",
    content_origin: "official",
    evidence_section: "understand",
    evidence: `Teaches the ${ref} requirements`,
    activity: "check",
    range_covered: noRangeCriteria[ref].learning_requirements,
    range_missing: [],
    spec_version: "v1.5",
    last_verified: "2026-12-18",
    run_id: runId,
  }));

await check("a run containing 3.3 and 5.1 stages and promotes", async () => {
  const store = makeStore({ active: "run_prev" });
  const result = await runCoverageImport({
    store,
    rows: noRangeRows("run_nr"),
    criteriaByRef: noRangeCriteria,
    runId: "run_nr",
  });
  assert.equal(result.ok, true);
  assert.equal(result.promoted, true);
  assert.equal(store.pointer.active_run_id, "run_nr");
  assert.equal(store.pointer.previous_run_id, "run_prev");
});

await check("a no-Range dry run writes nothing", async () => {
  const store = makeStore({ active: "run_prev" });
  const result = await runCoverageImport({
    store,
    rows: noRangeRows("run_nr"),
    criteriaByRef: noRangeCriteria,
    runId: "run_nr",
    dryRun: true,
  });
  assert.equal(result.ok, true);
  assert.equal(result.dryRun, true);
  assert.equal(store.calls.staged, 0);
  assert.equal(store.calls.promoted, 0);
  assert.equal(store.pointer.active_run_id, "run_prev");
});

await check("an unaccounted learning requirement refuses and leaves the active run alone", async () => {
  const store = makeStore({ active: "run_prev" });
  const bad = noRangeRows("run_nr");
  bad[0] = { ...bad[0], range_covered: ["regulatory bodies per industry"], range_missing: [] };
  const result = await runCoverageImport({
    store,
    rows: bad,
    criteriaByRef: noRangeCriteria,
    runId: "run_nr",
  });
  assert.equal(result.ok, false);
  assert.equal(result.code, RUN_FAILURE.INVALID_ROWS);
  assert.equal(store.calls.staged, 0);
  assert.equal(store.pointer.active_run_id, "run_prev");
});

await check("an untranscribed criterion refuses before any write", async () => {
  const store = makeStore({ active: "run_prev" });
  const broken = { ...criteriaByRef, "1.2": { ...criterion, range: [] } };
  const result = await runCoverageImport({
    store,
    rows: rows("run_1"),
    criteriaByRef: broken,
    runId: "run_1",
  });
  assert.equal(result.ok, false);
  assert.equal(result.code, RUN_FAILURE.INVALID_ROWS);
  assert.equal(store.calls.staged, 0);
  assert.equal(store.calls.promoted, 0);
  assert.equal(store.pointer.active_run_id, "run_prev");
});

console.log("— an empty run is refused before the lock —");

// The criteria are now seeded but no teaching-location mappings exist yet, so an
// empty run is reachable. Without this guard it would claim the lock, stage
// nothing, read nothing back and then promote a run with no rows, moving the
// pointer away from live coverage.
function makeSpyStore(options) {
  const inner = makeStore(options);
  const calls = { getPointer: 0, claimLock: 0, stageRows: 0, readStaged: 0, promote: 0, releaseLock: 0 };
  return {
    pointer: inner.pointer,
    calls,
    async getPointer() {
      calls.getPointer += 1;
      return inner.getPointer();
    },
    async claimLock(args) {
      calls.claimLock += 1;
      return inner.claimLock(args);
    },
    async stageRows(batch) {
      calls.stageRows += 1;
      return inner.stageRows(batch);
    },
    async readStaged(runId) {
      calls.readStaged += 1;
      return inner.readStaged(runId);
    },
    async promote(args) {
      calls.promote += 1;
      return inner.promote(args);
    },
    async releaseLock(args) {
      calls.releaseLock += 1;
      return inner.releaseLock(args);
    },
  };
}

const snapshot = (value) => JSON.parse(JSON.stringify(value));
const untouched = (calls) => Object.values(calls).every((count) => count === 0);

await check("no mappings refuses with a clear failure", async () => {
  const store = makeSpyStore({ active: "run_prev" });
  const result = await runCoverageImport({ store, rows: [], criteriaByRef, runId: "run_empty" });
  assert.equal(result.ok, false);
  assert.equal(result.code, RUN_FAILURE.NO_ROWS);
  assert.match(result.message, /no teaching-location mappings/i);
});

await check("no mappings claims no lock, stages nothing and promotes nothing", async () => {
  const store = makeSpyStore({ active: "run_prev" });
  await runCoverageImport({ store, rows: [], criteriaByRef, runId: "run_empty" });
  assert.deepEqual(store.calls, {
    getPointer: 0,
    claimLock: 0,
    stageRows: 0,
    readStaged: 0,
    promote: 0,
    releaseLock: 0,
  });
});

await check("no mappings leaves an existing active run exactly as it was", async () => {
  const store = makeSpyStore({ active: "run_live" });
  store.pointer.previous_run_id = "run_older";
  store.pointer.promoted_at = "2026-12-01T09:00:00.000Z";
  const before = snapshot(store.pointer);
  const result = await runCoverageImport({ store, rows: [], criteriaByRef, runId: "run_empty" });
  assert.equal(result.code, RUN_FAILURE.NO_ROWS);
  assert.deepEqual(snapshot(store.pointer), before);
  assert.equal(store.pointer.active_run_id, "run_live");
  assert.equal(store.pointer.lock_run_id, "");
});

await check("no mappings refuses a dry run too", async () => {
  const store = makeSpyStore({ active: "run_prev" });
  const result = await runCoverageImport({
    store,
    rows: [],
    criteriaByRef,
    runId: "run_empty",
    dryRun: true,
  });
  assert.equal(result.ok, false);
  assert.equal(result.code, RUN_FAILURE.NO_ROWS);
  assert.equal(untouched(store.calls), true);
});

await check("unseeded criteria are still reported ahead of the empty run", async () => {
  const store = makeSpyStore();
  const result = await runCoverageImport({ store, rows: [], criteriaByRef: {}, runId: "run_empty" });
  assert.equal(result.code, RUN_FAILURE.NO_CRITERIA);
  assert.equal(untouched(store.calls), true);
});

console.log(failed === 0 ? "\nAll coverage run checks passed." : `\n${failed} coverage run check(s) failed.`);
if (failed > 0) process.exit(1);