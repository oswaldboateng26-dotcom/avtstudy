/**
 * Seeding the canonical criteria.
 *
 * The platform has no transactions and no unique constraints, so this is not an
 * atomic import. Its safety comes from two things instead:
 *
 * - Convergence. One upsert keyed on (specification_id, ref, requirement_type)
 *   updates the records that already exist and creates the rest. A second run,
 *   or a re-run after an interruption, ends in the same state without
 *   duplicates. The key includes requirement_type because core criteria and
 *   occupational specialism performance outcomes are different instruments on
 *   the same specification and must never overwrite one another.
 *
 * - Verification. Nothing is trusted because the write returned: the records are
 *   read back and compared field by field against the manifest, including the
 *   absence of `range` on the criteria that print none.
 *
 * One platform behaviour is corrected rather than trusted. The entity layer
 * defaults an omitted array to [] when it creates a record, so a criterion that
 * prints no Range lands carrying `range: []` — a different and contradictory
 * statement that `validateCriteria` rejects. The seed therefore removes that
 * property explicitly after the write, for exactly the references that print
 * none, and only when the read-back shows it present. A merge never re-adds it,
 * so the repair holds on later runs.
 *
 * The remaining limit is deliberate: a merge cannot clear a field in general, so
 * a criterion that loses its printed Range is still not convertible by this path
 * beyond `range` itself. And concurrent seeds with the same key can duplicate
 * records, so the caller must be single-flight — administrator-only, triggered
 * once.
 */

export const SEED_FAILURE = {
  NO_SPECIFICATION: "no_specification",
  DUPLICATE_REFS: "duplicate_refs",
  INVALID_CRITERIA: "invalid_criteria",
  VERIFY_FAILED: "verify_failed",
};

/** The natural key. A record matching all three is updated; anything else is created. */
export const SEED_KEY = ["specification_id", "ref", "requirement_type"];

/** The official text and its provenance. Everything a student never sees, and
 * everything a coverage claim is measured against. */
const OFFICIAL_FIELDS = [
  "section",
  "section_name",
  "title",
  "has_explicit_range",
  "learning_requirements",
  "spec_version",
  "source_page",
  "source_url",
  "verification_status",
  "requirement_type",
  "sort_order",
  "last_verified",
];

/**
 * The record to write for one criterion.
 *
 * `range` is included only where the specification prints one. For 3.3 and 5.1
 * the property is left out entirely: null or an empty array would be a different
 * and contradictory statement, and `validateCriteria` rejects both.
 */
export function seedPayload(criterion, specificationId) {
  const payload = { specification_id: specificationId, ref: criterion.ref };
  for (const field of OFFICIAL_FIELDS) payload[field] = criterion[field];
  if (criterion.has_explicit_range !== false) payload.range = criterion.range;
  return payload;
}

const normalise = (value) => (value === undefined ? null : value);

/**
 * Field equality by value.
 *
 * Array fields must be compared structurally: a record read back from the
 * database carries fresh arrays, so `!==` would report every list as different
 * while the text is identical.
 */
const sameField = (a, b) => JSON.stringify(normalise(a)) === JSON.stringify(normalise(b));
const comparable = (record) => {
  const out = {};
  for (const field of OFFICIAL_FIELDS) out[field] = normalise(record?.[field]);
  return JSON.stringify(out);
};

/** Range presence is compared separately: absent, empty and populated are three
 * different statements and must never compare equal. */
function sameRange(a, b) {
  const aHas = Boolean(a) && "range" in a;
  const bHas = Boolean(b) && "range" in b;
  if (aHas !== bHas) return false;
  if (!aHas) return true;
  return JSON.stringify(a.range) === JSON.stringify(b.range);
}

/**
 * What a seed would do, before anything is written.
 *
 * Refuses on duplicate references in the manifest or already in the database:
 * a duplicate would be written twice under the same key, and the second write
 * would silently win. References stored but absent from the manifest are
 * reported, never deleted.
 */
export function buildSeedPlan({ manifest = [], storedRows = [], specificationId } = {}) {
  const problems = [];
  if (!specificationId) problems.push("no specification was resolved");

  const inManifest = new Map();
  for (const criterion of manifest) {
    const ref = criterion?.ref || "";
    if (!ref) {
      problems.push("a criterion has no reference");
      continue;
    }
    if (inManifest.has(ref)) problems.push(`duplicate reference "${ref}" in the manifest`);
    inManifest.set(ref, criterion);
  }
  if (!inManifest.size) problems.push("the manifest is empty");

  const stored = new Map();
  for (const row of storedRows) {
    const ref = row?.ref || "";
    if (stored.has(ref)) problems.push(`duplicate reference "${ref}" is already stored`);
    stored.set(ref, row);
  }

  const creates = [];
  const updates = [];
  const unchanged = [];
  const payloads = [];

  for (const criterion of manifest) {
    if (!criterion?.ref) continue;
    const payload = seedPayload(criterion, specificationId);
    payloads.push(payload);
    const existing = stored.get(criterion.ref);
    if (!existing) {
      creates.push(criterion.ref);
      continue;
    }
    const identical = comparable(existing) === comparable(payload) && sameRange(existing, payload);
    (identical ? unchanged : updates).push(criterion.ref);
  }

  const extraRefs = [...stored.keys()].filter((ref) => !inManifest.has(ref));
  const code = !problems.length
    ? null
    : problems.some((p) => p.includes("duplicate"))
      ? SEED_FAILURE.DUPLICATE_REFS
      : SEED_FAILURE.INVALID_CRITERIA;

  return {
    ok: problems.length === 0,
    code,
    problems: [...new Set(problems)],
    creates,
    updates,
    unchanged,
    extraRefs,
    payloads,
  };
}

/**
 * Compares what is actually stored against the manifest.
 *
 * This is the gate that matters: a write returning successfully proves nothing
 * about the text that landed. Every official field, the order of the learning
 * requirements, the sort order sequence and the presence or absence of `range`
 * are all checked on the read-back records.
 */
export function verifySeeded({ manifest = [], storedRows = [], specificationId } = {}) {
  const problems = [];
  const stored = new Map();

  for (const row of storedRows) {
    const ref = row?.ref || "";
    if (row?.specification_id !== specificationId) {
      problems.push(`${ref || "a record"} belongs to another specification`);
    }
    if (stored.has(ref)) problems.push(`duplicate reference "${ref}" is stored`);
    stored.set(ref, row);
  }

  if (storedRows.length !== manifest.length) {
    problems.push(`${storedRows.length} record(s) stored for ${manifest.length} criteria`);
  }

  const withoutRange = [];
  const withRange = [];

  for (const criterion of manifest) {
    const row = stored.get(criterion.ref);
    if (!row) {
      problems.push(`${criterion.ref} is missing`);
      continue;
    }
    const expected = seedPayload(criterion, specificationId);
    const differing = OFFICIAL_FIELDS.filter((field) => !sameField(row[field], expected[field]));
    if (differing.length) problems.push(`${criterion.ref} differs on ${differing.join(", ")}`);
    if (!sameRange(row, expected)) problems.push(`${criterion.ref} has the wrong range`);

    if (criterion.has_explicit_range === false) {
      if ("range" in row) problems.push(`${criterion.ref} prints no Range but the record carries one`);
      else withoutRange.push(criterion.ref);
    } else {
      if (!Array.isArray(row.range) || row.range.length === 0) {
        problems.push(`${criterion.ref} has a printed Range that is not stored`);
      } else {
        withRange.push(criterion.ref);
      }
    }
  }

  for (const ref of stored.keys()) {
    if (!manifest.some((criterion) => criterion.ref === ref)) {
      problems.push(`"${ref}" is stored but is not in the manifest`);
    }
  }

  const orders = storedRows.map((row) => row.sort_order).sort((a, b) => a - b);
  const sequence = orders.length === manifest.length && orders.every((value, index) => value === index + 1);
  if (!sequence) problems.push("sort_order is not the complete sequence 1..N");

  return {
    ok: problems.length === 0,
    problems: [...new Set(problems)],
    checked: manifest.length,
    stored: storedRows.length,
    withoutRange,
    withRange,
  };
}

/**
 * Runs one seed attempt against an injected store:
 * `listExisting(specificationId)` and `upsert(payloads, { key })`.
 */
export async function runCriterionSeed({ store, manifest = [], specificationId, dryRun = false }) {
  const before = await store.listExisting(specificationId);
  const plan = buildSeedPlan({ manifest, storedRows: before, specificationId });

  if (!plan.ok) {
    return {
      ok: false,
      code: plan.code || SEED_FAILURE.INVALID_CRITERIA,
      problems: plan.problems,
      plan,
      message: "The seed was refused before any write.",
    };
  }

  if (dryRun) {
    return {
      ok: true,
      dryRun: true,
      plan: { creates: plan.creates, updates: plan.updates, unchanged: plan.unchanged, extraRefs: plan.extraRefs },
      message: `Dry run: ${plan.creates.length} create(s), ${plan.updates.length} update(s), ${plan.unchanged.length} unchanged. Nothing was written.`,
    };
  }

  const written = await store.upsert(plan.payloads, { key: SEED_KEY });

  // A record created with an omitted array arrives carrying []. For the criteria
  // that print no Range that is a false statement, so it is removed — scoped to
  // those references, and only where the read-back shows the property present.
  let readBack = await store.listExisting(specificationId);
  const carryingEmptyRange = manifest
    .filter((criterion) => criterion.has_explicit_range === false)
    .map((criterion) => criterion.ref)
    .filter((ref) => {
      const row = readBack.find((entry) => entry.ref === ref);
      return Boolean(row) && "range" in row;
    });
  if (carryingEmptyRange.length && typeof store.unsetRange === "function") {
    await store.unsetRange({ specificationId, refs: carryingEmptyRange });
    readBack = await store.listExisting(specificationId);
  }

  const verification = verifySeeded({ manifest, storedRows: readBack, specificationId });

  return {
    ok: verification.ok,
    code: verification.ok ? null : SEED_FAILURE.VERIFY_FAILED,
    created: Number(written?.created || 0),
    updated: Number(written?.updated || 0),
    planned: { creates: plan.creates.length, updates: plan.updates.length, unchanged: plan.unchanged.length },
    extraRefs: plan.extraRefs,
    verification,
    message: verification.ok
      ? `${verification.stored} record(s) written and verified against the manifest.`
      : "The write completed but the stored records do not match the manifest.",
  };
}