/**
 * Criterion coverage rules.
 *
 * Everything here is a pure function of the canonical criteria and one run's
 * coverage rows. Nothing is stored as a status: a row cannot declare itself
 * complete, and a criterion cannot declare itself covered. The status is always
 * recomputed, so it can never drift from the evidence.
 *
 * The rules, in the order they are applied:
 *
 * - Only rows from the active run reach this module; the caller resolves the
 *   pointer and passes exactly one run's rows.
 * - Enrichment rows are AVT material beyond the specification and are excluded
 *   from the union entirely, whatever range they claim.
 * - Specialism rows are recorded but excluded from core coverage, so core
 *   completeness can never be reached through specialism teaching.
 * - Two rows for the same location that disagree make the criterion
 *   inconsistent rather than letting one silently win.
 * - A range entry that is not in the canonical range makes the criterion
 *   inconsistent: coverage is measured against the official text or not at all.
 * - A row is complete only when it has evidence, a learner activity, a
 *   verification date and the current specification version, and no gaps.
 * - A criterion is complete only when the union of its core rows covers the
 *   whole canonical range AND at least one of those rows is itself complete.
 *   Multiple partial or unverified rows can never add up to complete.
 */

export const STATUS = {
  COMPLETE: "complete",
  PARTIAL: "partial",
  MISSING: "missing",
  INCONSISTENT: "inconsistent",
};

export const SCOPE = { CORE: "core", SPECIALISM: "specialism" };
export const ORIGIN = { OFFICIAL: "official", ENRICHMENT: "enrichment" };
export const ACTIVITY = ["check", "practise"];
export const EVIDENCE_SECTIONS = ["understand", "example", "practise", "check", "notes", "cards", "questions"];

/** The location a row describes. Origin is part of it, so an enrichment note on
 * the same lesson as official teaching is a distinct row, not a duplicate. */
export function rowKey(row) {
  return [row?.criterion_ref || "", row?.topic_ref || "", row?.lesson_key || "", row?.content_origin || ""].join("|");
}

/** Everything that makes two rows for one location the same statement. */
function payloadOf(row) {
  return JSON.stringify({
    activity: row?.activity || "",
    evidence: row?.evidence || "",
    evidence_section: row?.evidence_section || "",
    range_covered: [...(row?.range_covered || [])].sort(),
    range_missing: [...(row?.range_missing || [])].sort(),
    last_verified: row?.last_verified || "",
    spec_version: row?.spec_version || "",
    qualification_scope: row?.qualification_scope || "",
  });
}

function canonicalRange(criterion) {
  return Array.isArray(criterion?.range) ? criterion.range : [];
}

/**
 * Whether one teaching location, on its own, fully discharges what it claims.
 * This is deliberately strict: a row with no learner activity, no verification
 * date, an old specification version or any outstanding gap is not complete.
 */
export function isRowComplete(row, criterion) {
  if (!row || !criterion) return false;
  if (row.content_origin !== ORIGIN.OFFICIAL) return false;
  if (row.qualification_scope !== SCOPE.CORE) return false;
  if (!Array.isArray(row.range_covered) || row.range_covered.length === 0) return false;
  if (Array.isArray(row.range_missing) && row.range_missing.length > 0) return false;
  if (!ACTIVITY.includes(row.activity)) return false;
  if (!EVIDENCE_SECTIONS.includes(row.evidence_section)) return false;
  if (!String(row.evidence || "").trim()) return false;
  if (!row.last_verified) return false;
  if (criterion.spec_version && row.spec_version !== criterion.spec_version) return false;
  return true;
}

/** The reasons a row falls short, for the admin view. */
function rowShortfalls(row, criterion) {
  const reasons = [];
  if (row.content_origin !== ORIGIN.OFFICIAL) reasons.push("enrichment only");
  if (row.qualification_scope !== SCOPE.CORE) reasons.push("specialism only");
  if (!(row.range_covered || []).length) reasons.push("no range claimed");
  if ((row.range_missing || []).length) reasons.push(`${row.range_missing.length} range gap(s)`);
  if (!ACTIVITY.includes(row.activity)) reasons.push("no learner activity");
  if (!EVIDENCE_SECTIONS.includes(row.evidence_section) || !String(row.evidence || "").trim()) {
    reasons.push("no specific evidence");
  }
  if (!row.last_verified) reasons.push("not verified");
  if (criterion.spec_version && row.spec_version !== criterion.spec_version) reasons.push("wrong spec version");
  return reasons;
}

/**
 * The computed status of one criterion.
 *
 * Returns the locations too, so the admin view and the tests read the same
 * derivation rather than re-implementing it.
 */
export function criterionStatus(criterion, rows = []) {
  const range = canonicalRange(criterion);
  const ref = criterion?.ref || "";
  const all = (rows || []).filter((row) => row && row.criterion_ref === ref);

  const problems = [];
  if (!range.length) problems.push("canonical range is empty");

  // One statement per location. Rows that agree collapse; rows that disagree
  // are a defect, and the safe answer is never "complete".
  const byKey = new Map();
  for (const row of all) {
    const key = rowKey(row);
    if (!byKey.has(key)) byKey.set(key, []);
    byKey.get(key).push(row);
  }
  const unique = [];
  for (const [key, group] of byKey) {
    const payloads = new Set(group.map(payloadOf));
    if (payloads.size > 1) problems.push(`two rows for ${key} disagree`);
    unique.push(group[0]);
  }
  // Deterministic from here on: the same rows in any order produce the same
  // result, including the order of the locations and of the reasons.
  unique.sort((a, b) => (rowKey(a) < rowKey(b) ? -1 : rowKey(a) > rowKey(b) ? 1 : 0));

  // Coverage is measured against the official range or not at all.
  for (const row of unique) {
    for (const entry of [...(row.range_covered || []), ...(row.range_missing || [])]) {
      if (range.length && !range.includes(entry)) {
        problems.push(`unknown range entry "${entry}" on ${row.lesson_key || row.topic_ref || "topic"}`);
      }
    }
  }

  const core = unique.filter(
    (row) => row.qualification_scope === SCOPE.CORE && row.content_origin === ORIGIN.OFFICIAL,
  );

  const covered = new Set();
  for (const row of core) for (const entry of row.range_covered || []) covered.add(entry);
  const missing = range.filter((entry) => !covered.has(entry));
  const completeRows = core.filter((row) => isRowComplete(row, criterion));

  let status;
  const reasons = [...new Set(problems)].sort();
  if (reasons.length) {
    status = STATUS.INCONSISTENT;
  } else if (!core.length) {
    status = STATUS.MISSING;
    reasons.push("no core teaching location records this criterion");
  } else if (missing.length === 0 && completeRows.length > 0) {
    status = STATUS.COMPLETE;
  } else {
    status = STATUS.PARTIAL;
    if (missing.length) reasons.push(`${missing.length} range requirement(s) not covered`);
    // The correction: a union of partial rows is still partial.
    if (!completeRows.length) reasons.push("no single location is complete (evidence, activity and verification all required)");
  }

  return {
    ref,
    section: criterion?.section ?? null,
    section_name: criterion?.section_name || "",
    title: criterion?.title || "",
    requirement_type: criterion?.requirement_type || "core_criterion",
    status,
    covered: range.filter((entry) => covered.has(entry)),
    missing,
    reasons,
    locations: unique.map((row) => ({
      topic_ref: row.topic_ref || "",
      topic_title: row.topic_title || "",
      lesson_key: row.lesson_key || "",
      lesson_title: row.lesson_title || "",
      scope: row.qualification_scope || "",
      origin: row.content_origin || "",
      evidence_section: row.evidence_section || "",
      evidence: row.evidence || "",
      activity: row.activity || "",
      range_covered: row.range_covered || [],
      range_missing: row.range_missing || [],
      last_verified: row.last_verified || "",
      contributes: row.qualification_scope === SCOPE.CORE && row.content_origin === ORIGIN.OFFICIAL,
      complete: isRowComplete(row, criterion),
      shortfalls: rowShortfalls(row, criterion),
    })),
  };
}

function refOrder(a, b) {
  const [as, ar] = String(a.ref || "").split(".").map((n) => Number(n) || 0);
  const [bs, br] = String(b.ref || "").split(".").map((n) => Number(n) || 0);
  return as - bs || ar - br;
}

/**
 * Totals overall and per official section. Core and specialism are counted
 * separately and never combined, because they are different assessment
 * instruments.
 */
export function coverageSummary(criteria = [], rows = []) {
  const results = criteria.map((criterion) => criterionStatus(criterion, rows));

  const core = results.filter((r) => r.requirement_type === "core_criterion");
  const outcomes = results.filter((r) => r.requirement_type !== "core_criterion");

  const count = (list) => {
    const out = { total: list.length, complete: 0, partial: 0, missing: 0, inconsistent: 0 };
    for (const item of list) out[item.status] += 1;
    return out;
  };

  const sections = new Map();
  for (const item of core) {
    const key = item.section ?? 0;
    if (!sections.has(key)) {
      sections.set(key, { section: key, section_name: item.section_name, criteria: [] });
    }
    sections.get(key).criteria.push(item);
  }

  return {
    ...count(results),
    core: count(core),
    specialism: count(outcomes),
    bySection: [...sections.values()]
      .sort((a, b) => a.section - b.section)
      .map((entry) => ({
        section: entry.section,
        section_name: entry.section_name,
        ...count(entry.criteria),
      })),
    results: results.sort(refOrder),
  };
}

/**
 * Validates a staged dataset before it may be promoted. A run that fails any of
 * these is discarded and the previously active run stays live.
 */
export function validateStagedRows(rows = [], criteriaByRef = {}) {
  const problems = [];
  const seen = new Map();

  for (const row of rows) {
    if (!row || typeof row !== "object") {
      problems.push("a row is not an object");
      continue;
    }
    const criterion = criteriaByRef[row.criterion_ref];
    if (!criterion) {
      problems.push(`unknown criterion "${row.criterion_ref || ""}"`);
      continue;
    }
    if (![SCOPE.CORE, SCOPE.SPECIALISM].includes(row.qualification_scope)) {
      problems.push(`bad scope on ${row.criterion_ref}`);
    }
    if (![ORIGIN.OFFICIAL, ORIGIN.ENRICHMENT].includes(row.content_origin)) {
      problems.push(`bad origin on ${row.criterion_ref}`);
    }
    if (!row.spec_version) {
      problems.push(`no specification version on ${row.criterion_ref}`);
    } else if (criterion.spec_version && row.spec_version !== criterion.spec_version) {
      problems.push(`specification version mismatch on ${row.criterion_ref}`);
    }

    const range = canonicalRange(criterion);
    if (!range.length) problems.push(`criterion ${row.criterion_ref} has no canonical range`);
    for (const entry of [...(row.range_covered || []), ...(row.range_missing || [])]) {
      if (!range.includes(entry)) problems.push(`unknown range entry "${entry}" on ${row.criterion_ref}`);
    }
    if (row.content_origin === ORIGIN.OFFICIAL && !(row.range_covered || []).length) {
      problems.push(`official row with no range claimed on ${row.criterion_ref}`);
    }

    const key = rowKey(row);
    const payload = payloadOf(row);
    if (seen.has(key) && seen.get(key) !== payload) problems.push(`two rows for ${key} disagree`);
    seen.set(key, payload);
  }

  return { ok: problems.length === 0, problems: [...new Set(problems)] };
}