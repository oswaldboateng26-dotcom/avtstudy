import assert from "node:assert/strict";
import { coreCriteria } from "../src/lib/content/tlevel-management/criteria.js";
import {
  SEED_FAILURE,
  SEED_KEY,
  buildSeedPlan,
  runCriterionSeed,
  seedPayload,
  verifySeeded,
} from "../src/lib/criterionSeed.js";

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

console.log("— criterion seed: plan, write and read-back verification —");

const SPEC = "spec_8715";

/** An in-memory Criterion table that mirrors the platform's upsert semantics:
 * keyed matching, merging updates, and no ability to clear an absent field. */
function makeStore(initial = [], options = {}) {
  const rows = initial.map((row) => ({ ...row }));
  // Captured here because the upsert parameter below also names `options`.
  const defaultEmptyRange = Boolean(options.defaultEmptyRange);
  const calls = { listExisting: 0, upsert: 0, unsetRange: 0, key: null, batch: 0 };
  return {
    rows,
    calls,
    async unsetRange({ refs }) {
      calls.unsetRange += 1;
      for (const row of rows) {
        if (refs.includes(row.ref)) delete row.range;
      }
      return { updated: refs.length };
    },
    async listExisting() {
      calls.listExisting += 1;
      // A real read-back returns fresh arrays, never the references that were
      // sent, so the double hands back copies too.
      return JSON.parse(JSON.stringify(rows));
    },
    async upsert(payloads, options) {
      calls.upsert += 1;
      calls.key = options?.key;
      calls.batch = payloads.length;
      let created = 0;
      let updated = 0;
      for (const payload of payloads) {
        const index = rows.findIndex((row) => options.key.every((field) => row[field] === payload[field]));
        if (index >= 0) {
          rows[index] = { ...rows[index], ...payload };
          updated += 1;
        } else {
          const row = { ...payload, id: `id_${rows.length + 1}` };
          // Mirrors the platform: an omitted array is defaulted to [] on create,
          // but never re-added by a merge.
          if (defaultEmptyRange && !("range" in row)) row.range = [];
          rows.push(row);
          created += 1;
        }
      }
      return { created, updated, records: rows };
    },
  };
}

const payloadsOf = () => coreCriteria.map((criterion) => seedPayload(criterion, SPEC));

await check("the manifest is the approved 38-criterion set", async () => {
  assert.equal(coreCriteria.length, 38);
  assert.equal(coreCriteria.filter((c) => c.has_explicit_range === false).length, 2);
});

await check("3.3 and 5.1 carry no range property at all", async () => {
  for (const ref of ["3.3", "5.1"]) {
    const criterion = coreCriteria.find((c) => c.ref === ref);
    const payload = seedPayload(criterion, SPEC);
    assert.equal("range" in payload, false, `${ref} must not carry a range key`);
    assert.equal(payload.has_explicit_range, false);
  }
});

await check("the other 36 carry a non-empty range", async () => {
  const withRange = coreCriteria.filter((c) => c.has_explicit_range !== false);
  assert.equal(withRange.length, 36);
  for (const criterion of withRange) {
    const payload = seedPayload(criterion, SPEC);
    assert.equal(Array.isArray(payload.range) && payload.range.length > 0, true, criterion.ref);
  }
});

await check("an empty database plans 38 creates and nothing else", async () => {
  const store = makeStore();
  const plan = buildSeedPlan({ manifest: coreCriteria, storedRows: [], specificationId: SPEC });
  assert.equal(plan.ok, true);
  assert.equal(plan.creates.length, 38);
  assert.equal(plan.updates.length, 0);
  assert.equal(plan.unchanged.length, 0);
  assert.equal(plan.payloads.length, 38);
  assert.equal(store.calls.upsert, 0);
});

await check("a dry run reports the plan and writes nothing", async () => {
  const store = makeStore();
  const result = await runCriterionSeed({
    store,
    manifest: coreCriteria,
    specificationId: SPEC,
    dryRun: true,
  });
  assert.equal(result.ok, true);
  assert.equal(result.dryRun, true);
  assert.equal(result.plan.creates.length, 38);
  assert.equal(store.calls.upsert, 0);
  assert.equal(store.rows.length, 0);
});

await check("one upsert on the three-field key writes all 38 and verifies", async () => {
  const store = makeStore();
  const result = await runCriterionSeed({ store, manifest: coreCriteria, specificationId: SPEC });
  assert.equal(result.ok, true);
  assert.equal(result.created, 38);
  assert.equal(store.calls.upsert, 1);
  assert.deepEqual(store.calls.key, SEED_KEY);
  assert.deepEqual(SEED_KEY, ["specification_id", "ref", "requirement_type"]);
  assert.equal(store.calls.batch, 38);
  assert.equal(store.rows.length, 38);
  assert.equal(result.verification.checked, 38);
  assert.equal(result.verification.stored, 38);
  assert.deepEqual(result.verification.withoutRange.sort(), ["3.3", "5.1"]);
  assert.equal(result.verification.withRange.length, 36);
});

await check("an empty range defaulted on create is removed for 3.3 and 5.1", async () => {
  const store = makeStore([], { defaultEmptyRange: true });
  const result = await runCriterionSeed({ store, manifest: coreCriteria, specificationId: SPEC });
  assert.equal(result.ok, true);
  assert.equal(result.created, 38);
  assert.equal(store.calls.unsetRange, 1);
  const noRange = store.rows.filter((row) => row.has_explicit_range === false);
  assert.deepEqual(noRange.map((row) => row.ref).sort(), ["3.3", "5.1"]);
  assert.equal(
    noRange.every((row) => !("range" in row)),
    true,
    "a no-Range criterion must not carry a range property",
  );
  assert.equal(result.verification.withoutRange.length, 2);
});

await check("array fields are compared by value, not by reference", async () => {
  const store = makeStore();
  await runCriterionSeed({ store, manifest: coreCriteria, specificationId: SPEC });
  const fresh = JSON.parse(JSON.stringify(store.rows));
  const result = verifySeeded({ manifest: coreCriteria, storedRows: fresh, specificationId: SPEC });
  assert.deepEqual(result.problems, []);
  assert.equal(result.ok, true);
});

await check("a second run creates nothing and still verifies", async () => {
  const store = makeStore();
  await runCriterionSeed({ store, manifest: coreCriteria, specificationId: SPEC });
  const second = await runCriterionSeed({ store, manifest: coreCriteria, specificationId: SPEC });
  assert.equal(second.ok, true);
  assert.equal(second.created, 0);
  assert.equal(store.rows.length, 38);
  assert.equal(second.verification.ok, true);
});

await check("an interrupted seed converges on re-run", async () => {
  // 20 records written before the process died; the remaining 18 are missing.
  const store = makeStore(payloadsOf().slice(0, 20));
  const plan = buildSeedPlan({ manifest: coreCriteria, storedRows: store.rows, specificationId: SPEC });
  assert.equal(plan.creates.length, 18);
  assert.equal(plan.unchanged.length, 20);

  const result = await runCriterionSeed({ store, manifest: coreCriteria, specificationId: SPEC });
  assert.equal(result.ok, true);
  assert.equal(result.created, 18);
  assert.equal(store.rows.length, 38);
  assert.equal(new Set(store.rows.map((row) => row.ref)).size, 38);
});

await check("duplicate references already stored refuse before any write", async () => {
  const rows = payloadsOf();
  const store = makeStore([...rows, { ...rows[0], id: "dupe" }]);
  const result = await runCriterionSeed({ store, manifest: coreCriteria, specificationId: SPEC });
  assert.equal(result.ok, false);
  assert.equal(result.code, SEED_FAILURE.DUPLICATE_REFS);
  assert.equal(store.calls.upsert, 0);
});

await check("duplicate references in the manifest refuse before any write", async () => {
  const store = makeStore();
  const manifest = [...coreCriteria, { ...coreCriteria[0] }];
  const result = await runCriterionSeed({ store, manifest, specificationId: SPEC });
  assert.equal(result.ok, false);
  assert.equal(result.code, SEED_FAILURE.DUPLICATE_REFS);
  assert.equal(store.calls.upsert, 0);
});

await check("an empty manifest refuses", async () => {
  const store = makeStore();
  const result = await runCriterionSeed({ store, manifest: [], specificationId: SPEC });
  assert.equal(result.ok, false);
  assert.equal(store.calls.upsert, 0);
});

await check("verification catches a missing record", async () => {
  const store = makeStore();
  await runCriterionSeed({ store, manifest: coreCriteria, specificationId: SPEC });
  const partial = store.rows.filter((row) => row.ref !== "7.4");
  const result = verifySeeded({ manifest: coreCriteria, storedRows: partial, specificationId: SPEC });
  assert.equal(result.ok, false);
  assert.equal(result.problems.some((problem) => problem.includes("7.4 is missing")), true);
});

await check("verification catches a range on a criterion that prints none", async () => {
  const store = makeStore();
  await runCriterionSeed({ store, manifest: coreCriteria, specificationId: SPEC });
  const tampered = store.rows.map((row) => (row.ref === "3.3" ? { ...row, range: [] } : row));
  const result = verifySeeded({ manifest: coreCriteria, storedRows: tampered, specificationId: SPEC });
  assert.equal(result.ok, false);
  assert.equal(result.problems.some((problem) => problem.includes("3.3")), true);
});

await check("verification catches altered official text", async () => {
  const store = makeStore();
  await runCriterionSeed({ store, manifest: coreCriteria, specificationId: SPEC });
  const tampered = store.rows.map((row) =>
    row.ref === "1.1" ? { ...row, title: `${row.title} (edited)` } : row,
  );
  const result = verifySeeded({ manifest: coreCriteria, storedRows: tampered, specificationId: SPEC });
  assert.equal(result.ok, false);
  assert.equal(result.problems.some((problem) => problem.includes("1.1 differs on title")), true);
});

await check("verification catches a broken sort order", async () => {
  const store = makeStore();
  await runCriterionSeed({ store, manifest: coreCriteria, specificationId: SPEC });
  const tampered = store.rows.map((row) => (row.ref === "1.1" ? { ...row, sort_order: 99 } : row));
  const result = verifySeeded({ manifest: coreCriteria, storedRows: tampered, specificationId: SPEC });
  assert.equal(result.ok, false);
  assert.equal(result.problems.some((problem) => problem.includes("sort_order")), true);
});

await check("verification catches a record from another specification", async () => {
  const store = makeStore();
  await runCriterionSeed({ store, manifest: coreCriteria, specificationId: SPEC });
  const tampered = store.rows.map((row) =>
    row.ref === "2.1" ? { ...row, specification_id: "other_spec" } : row,
  );
  const result = verifySeeded({ manifest: coreCriteria, storedRows: tampered, specificationId: SPEC });
  assert.equal(result.ok, false);
  assert.equal(result.problems.some((problem) => problem.includes("another specification")), true);
});

await check("verification catches a stored reference outside the manifest", async () => {
  const store = makeStore();
  await runCriterionSeed({ store, manifest: coreCriteria, specificationId: SPEC });
  const extra = [...store.rows, { ...store.rows[0], ref: "9.9", id: "extra" }];
  const result = verifySeeded({ manifest: coreCriteria, storedRows: extra, specificationId: SPEC });
  assert.equal(result.ok, false);
  assert.equal(result.problems.some((problem) => problem.includes("9.9")), true);
});

console.log(failed === 0 ? "\nAll criterion seed checks passed." : `\n${failed} criterion seed check(s) failed.`);
if (failed > 0) process.exit(1);