import { validateStagedRows } from "./criterionCoverage.js";

/**
 * Staging and promotion of a coverage run.
 *
 * The platform has no transactions across records and no unique constraints, so
 * the only atomic write available is a compare-and-set on exactly one record.
 * This module is built around that single fact:
 *
 * - A run writes its rows tagged with its own `run_id`. Nothing active is
 *   touched, so a failed or interrupted run cannot damage the live set.
 * - Promotion is one compare-and-set on the CoverageRun singleton. Conditions on
 *   a query that names a single id are re-checked at write time, so exactly one
 *   of two competing runs can win.
 * - The lock is advisory. If it expires mid-run a second run may stage, which is
 *   harmless because the two runs never share rows and only one can promote.
 *
 * The store is injected so the failure paths can be tested without a database.
 */

export const RUN_FAILURE = {
  NO_CRITERIA: "no_criteria",
  NO_ROWS: "no_rows",
  INVALID_ROWS: "invalid_rows",
  NO_POINTER: "no_pointer",
  LOCK_HELD: "lock_held",
  STAGE_INCOMPLETE: "stage_incomplete",
  PROMOTION_CONFLICT: "promotion_conflict",
};

const MESSAGES = {
  [RUN_FAILURE.NO_CRITERIA]:
    "No criteria are seeded for this specification, so nothing can be measured against the official text. Seeding is blocked until the criteria are verified verbatim.",
  [RUN_FAILURE.NO_ROWS]:
    "No teaching-location mappings exist yet, so there is nothing to measure. Nothing was staged and the active coverage was left untouched.",
  [RUN_FAILURE.INVALID_ROWS]: "The staged rows failed validation, so the active coverage was left untouched.",
  [RUN_FAILURE.NO_POINTER]: "This specification has no coverage run record, so there is nothing safe to promote into.",
  [RUN_FAILURE.LOCK_HELD]: "Another coverage run is staging. Nothing was changed; try again shortly.",
  [RUN_FAILURE.STAGE_INCOMPLETE]: "The staged rows did not all arrive, so the active coverage was left untouched.",
  [RUN_FAILURE.PROMOTION_CONFLICT]: "Another run was promoted first. This run was discarded and the promoted run stays active.",
};

function failure(code, detail = {}) {
  return { ok: false, code, detail, message: MESSAGES[code] || "The coverage run could not be completed." };
}

/**
 * Runs one import attempt.
 *
 * `store` supplies: getPointer, claimLock, stageRows, readStaged, promote,
 * releaseLock. Every method returns the platform's own result shape, so the
 * same code runs against the real entities and against the test double.
 */
export async function runCoverageImport({
  store,
  rows = [],
  criteriaByRef = {},
  runId,
  now = Date.now(),
  dryRun = false,
  lockMs = 120000,
}) {
  if (!runId) throw new Error("runCoverageImport needs a runId");

  if (!Object.keys(criteriaByRef).length) {
    return failure(RUN_FAILURE.NO_CRITERIA, { expected: rows.length });
  }

  // Nothing to measure. This guard sits before the dry-run branch and before any
  // store call: an empty run would otherwise claim the lock, stage nothing, read
  // nothing back and then promote a run with no rows, moving the pointer away
  // from live coverage.
  if (!rows.length) {
    return failure(RUN_FAILURE.NO_ROWS, { expected: 0 });
  }

  const validation = validateStagedRows(rows, criteriaByRef);
  if (!validation.ok) {
    return failure(RUN_FAILURE.INVALID_ROWS, { problems: validation.problems, expected: rows.length });
  }

  if (dryRun) {
    return {
      ok: true,
      dryRun: true,
      runId,
      expected: rows.length,
      problems: [],
      message: `Dry run: ${rows.length} row(s) would be staged and then promoted. Nothing was written.`,
    };
  }

  const pointer = await store.getPointer();
  if (!pointer) return failure(RUN_FAILURE.NO_POINTER);

  const claimed = await store.claimLock({ id: pointer.id, runId, untilMs: now + lockMs });
  if (!claimed || claimed.updated !== 1) {
    return failure(RUN_FAILURE.LOCK_HELD, { activeRunId: pointer.active_run_id || "" });
  }

  try {
    let created;
    try {
      created = await store.stageRows(rows);
    } catch (error) {
      // A staging write that fails part way leaves rows tagged with this run id
      // and nothing else: the pointer still names the previous run, so the live
      // coverage is untouched and this run is simply discarded.
      return failure(RUN_FAILURE.STAGE_INCOMPLETE, {
        expected: rows.length,
        reason: String(error?.message || error),
      });
    }
    const createdCount = Array.isArray(created) ? created.length : Number(created?.created || 0);
    if (createdCount !== rows.length) {
      return failure(RUN_FAILURE.STAGE_INCOMPLETE, { expected: rows.length, created: createdCount });
    }

    // Read back before promoting: a run is only ever trusted once its rows are
    // actually there and complete.
    const staged = await store.readStaged(runId);
    if (!Array.isArray(staged) || staged.length !== rows.length) {
      return failure(RUN_FAILURE.STAGE_INCOMPLETE, {
        expected: rows.length,
        readBack: Array.isArray(staged) ? staged.length : 0,
      });
    }

    const promoted = await store.promote({
      id: pointer.id,
      expectedActive: pointer.active_run_id || "",
      runId,
      now,
    });
    if (!promoted || promoted.updated !== 1) {
      return failure(RUN_FAILURE.PROMOTION_CONFLICT, { activeRunId: pointer.active_run_id || "" });
    }

    return {
      ok: true,
      promoted: true,
      runId,
      previousRunId: pointer.active_run_id || "",
      expected: rows.length,
      created: createdCount,
      message: `${rows.length} row(s) staged and promoted. The previous run is kept for traceability.`,
    };
  } finally {
    // Best effort. If this fails the lock expires on its own, and correctness
    // never depended on it.
    try {
      await store.releaseLock({ id: pointer.id, runId });
    } catch {
      /* the lock expires by itself */
    }
  }
}