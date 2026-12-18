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

console.log(failed === 0 ? "\nAll coverage run checks passed." : `\n${failed} coverage run check(s) failed.`);
if (failed > 0) process.exit(1);