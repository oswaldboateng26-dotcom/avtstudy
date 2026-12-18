import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireUser } from "@/lib/auth-middleware";
import { asItems } from "@/lib/study";
import { httpError } from "@/lib/httpError";
import { coverageSummary, validateCriteria } from "@/lib/criterionCoverage";
import { runCoverageImport } from "@/lib/coverageRun";
import { coverageMappings, coreCriteria } from "@/lib/content/tlevel-management/criteria";
import { runCriterionSeed } from "@/lib/criterionSeed";

/**
 * The criterion measurement foundation.
 *
 * Both handlers are administrator-only, and both re-check the role themselves:
 * a server function is a public endpoint, so the gate cannot live in the UI.
 *
 * The detailed records never leave this layer except to an administrator. The
 * Criterion and CriterionCoverage entities are admin-only on every operation, so
 * a student query returns nothing; and no student-facing server function reads
 * them at all in this phase.
 */

const SPEC_CODE = "8715";

function requireAdmin(user) {
  if (!user || user.role !== "admin") {
    throw httpError(403, "This area is for administrators.");
  }
}

async function findSpecification(base44) {
  const page = await base44.entities.Specification.filter({ code: SPEC_CODE }, { limit: 5 });
  return asItems(page)[0] || null;
}

/** Reads one run's rows and computes every status from them. */
async function loadRun(base44, specificationId, runId) {
  if (!runId) return [];
  const page = await base44.entities.CriterionCoverage.filter(
    { specification_id: specificationId, run_id: runId },
    { limit: 500 },
  );
  return asItems(page);
}

/**
 * The read-only audit. Returns the canonical criteria, the active run's rows and
 * the computed status of each criterion, including evidence and outstanding
 * range gaps for an administrator to review.
 */
export const getCoverageAudit = createServerFn({ method: "GET" })
  .middleware([requireUser])
  .handler(async ({ context }) => {
    requireAdmin(context.user);
    const base44 = context.getBase44();

    const spec = await findSpecification(base44);
    if (!spec) {
      return {
        specification: null,
        pointer: null,
        activeRunId: "",
        rowCount: 0,
        criteria: [],
        summary: coverageSummary([]),
        pendingSource: true,
      };
    }

    const [criteriaPage, pointerPage] = await Promise.all([
      base44.entities.Criterion.filter(
        { specification_id: spec.id, requirement_type: "core_criterion" },
        { limit: 100 },
      ),
      base44.entities.CoverageRun.filter({ specification_id: spec.id }, { limit: 1 }),
    ]);

    const criteria = asItems(criteriaPage);
    const pointer = asItems(pointerPage)[0] || null;
    const activeRunId = pointer?.active_run_id || "";
    const rows = await loadRun(base44, spec.id, activeRunId);
    const summary = coverageSummary(criteria, rows);

    return {
      specification: {
        id: spec.id,
        subject_name: spec.subject_name,
        code: spec.code,
        version: spec.version,
      },
      pointer: pointer
        ? {
            active_run_id: activeRunId,
            previous_run_id: pointer.previous_run_id || "",
            promoted_at: pointer.promoted_at || "",
            lock_until_ms: pointer.lock_until_ms || 0,
          }
        : null,
      activeRunId,
      rowCount: rows.length,
      criteria: summary.results,
      summary,
      pendingSource: criteria.length === 0,
    };
  });

/**
 * The store the orchestration talks to. Every method returns the platform's own
 * result shape, so `runCoverageImport` reads the same values here as it does
 * against the test double.
 *
 * The two writes that matter are both compare-and-sets naming a single id,
 * which is the only case the platform re-checks at write time.
 */
function makeStore(service, specificationId) {
  return {
    async getPointer() {
      const page = await service.entities.CoverageRun.filter({ specification_id: specificationId }, { limit: 1 });
      return asItems(page)[0] || null;
    },
    claimLock({ id, runId, untilMs }) {
      return service.entities.CoverageRun.updateMany(
        { id, lock_until_ms: { $lt: Date.now() } },
        { $set: { lock_run_id: runId, lock_until_ms: untilMs } },
      );
    },
    stageRows(rows) {
      return service.entities.CriterionCoverage.bulkCreate(rows);
    },
    async readStaged(runId) {
      const page = await service.entities.CriterionCoverage.filter(
        { specification_id: specificationId, run_id: runId },
        { limit: 500 },
      );
      return asItems(page);
    },
    promote({ id, expectedActive, runId, now }) {
      return service.entities.CoverageRun.updateMany(
        { id, active_run_id: expectedActive },
        {
          $set: {
            active_run_id: runId,
            previous_run_id: expectedActive,
            promoted_at: new Date(now).toISOString(),
          },
        },
      );
    },
    releaseLock({ id, runId }) {
      return service.entities.CoverageRun.updateMany(
        { id, lock_run_id: runId },
        { $set: { lock_run_id: "", lock_until_ms: 0 } },
      );
    },
  };
}

/**
 * Stages and promotes one coverage run. A dry run validates the whole dataset and
 * writes nothing.
 *
 * Nothing active is ever deleted or overwritten: the new rows carry a new run id,
 * and the previous run stays live until the single-record promotion succeeds.
 */
export const stageCoverageRun = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(z.object({ dryRun: z.boolean().optional() }))
  .handler(async ({ data, context }) => {
    requireAdmin(context.user);
    const service = context.getBase44().asServiceRole;

    const spec = await findSpecification(service);
    if (!spec) {
      return { ok: false, code: "no_specification", message: "The Management and Administration specification is not loaded." };
    }

    const criteria = asItems(
      await service.entities.Criterion.filter(
        { specification_id: spec.id, requirement_type: "core_criterion" },
        { limit: 100 },
      ),
    );
    const criteriaByRef = Object.fromEntries(criteria.map((criterion) => [criterion.ref, criterion]));

    // Criterion-level integrity is checked before a single row is built: a
    // criterion whose official text is not transcribed must never reach staging.
    const criteriaCheck = validateCriteria(criteria);
    if (!criteriaCheck.ok) {
      return {
        ok: false,
        code: "criteria_invalid",
        message: "The criterion records are incomplete or contradictory, so nothing was staged.",
        problems: criteriaCheck.problems,
        rowCount: 0,
        criteriaCount: criteria.length,
      };
    }

    // Resolve topics by spec_ref, so a re-import cannot break the link.
    const topics = asItems(await service.entities.Topic.filter({ specification_id: spec.id }, { limit: 400 }));
    const topicByRef = Object.fromEntries(topics.map((topic) => [topic.spec_ref, topic]));

    const runId = `run_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;

    const rows = coverageMappings.map((mapping) => {
      const topic = topicByRef[mapping.topic_ref] || null;
      const lesson = topic
        ? (topic.lessons || []).find((entry) => entry.key === mapping.lesson_key) || null
        : null;
      return {
        ...mapping,
        specification_id: spec.id,
        run_id: runId,
        topic_id: topic?.id || "",
        topic_title: topic?.title || "",
        lesson_title: lesson?.title || "",
        record_key: [
          mapping.criterion_ref,
          mapping.topic_ref || "",
          mapping.lesson_key || "",
          mapping.content_origin,
        ].join("|"),
      };
    });

    const store = makeStore(service, spec.id);
    const result = await runCoverageImport({
      store,
      rows,
      criteriaByRef,
      runId,
      dryRun: Boolean(data?.dryRun),
    });

    return { ...result, runId, rowCount: rows.length, criteriaCount: criteria.length };
  });

/**
 * Seeds the canonical criteria from the manifest.
 *
 * Administrator-only, and a dry run by default in spirit: `dryRun` reports the
 * exact creates and updates and writes nothing. The manifest is validated before
 * a single record is written, the specification is resolved by code and must be
 * unique, and the write is one upsert keyed on the natural key. Nothing is
 * reported as seeded until the records have been read back and compared against
 * the manifest.
 */
export const seedCriteria = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(z.object({ dryRun: z.boolean().optional() }))
  .handler(async ({ data, context }) => {
    requireAdmin(context.user);
    const service = context.getBase44().asServiceRole;

    const matches = asItems(await service.entities.Specification.filter({ code: SPEC_CODE }, { limit: 5 }));
    if (matches.length !== 1) {
      return {
        ok: false,
        code: "specification_not_unique",
        matches: matches.map((spec) => ({ id: spec.id, code: spec.code })),
        message:
          matches.length === 0
            ? "No specification with code 8715 is loaded, so nothing was seeded."
            : "More than one specification with code 8715 exists, so nothing was seeded.",
      };
    }
    const spec = matches[0];

    const criteriaCheck = validateCriteria(coreCriteria);
    if (!criteriaCheck.ok) {
      return {
        ok: false,
        code: "criteria_invalid",
        problems: criteriaCheck.problems,
        message: "The manifest failed validation, so nothing was seeded.",
      };
    }

    const store = {
      listExisting(specificationId) {
        return service.entities.Criterion.filter({ specification_id: specificationId }, { limit: 200 }).then(asItems);
      },
      upsert(payloads, options) {
        return service.entities.Criterion.upsert(payloads, options);
      },
      // The entity layer defaults an omitted array to [] on create, so a
      // criterion that prints no Range would otherwise carry a false empty one.
      unsetRange({ specificationId, refs }) {
        return service.entities.Criterion.updateMany(
          { specification_id: specificationId, ref: { $in: refs } },
          { $unset: { range: "" } },
        );
      },
    };

    const result = await runCriterionSeed({
      store,
      manifest: coreCriteria,
      specificationId: spec.id,
      dryRun: Boolean(data?.dryRun),
    });

    return { ...result, specificationId: spec.id, specCode: spec.code };
  });