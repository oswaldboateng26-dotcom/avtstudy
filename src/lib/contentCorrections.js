/**
 * Targeted content corrections.
 *
 * A correction is an exact piece of published text and its replacement, scoped
 * to one topic (and that topic's platform flashcards, questions and lesson
 * answers) or to the specification record. Nothing is created or deleted: only
 * the fields whose text actually changes are written, by record id, so ids,
 * relationships, statuses and student records are untouched.
 *
 * Safety rules:
 * - Each correction declares how many record fields it expects to change. If a
 *   pending correction matches a different number, nothing is written.
 * - A correction that neither matches nor shows its replacement already in
 *   place is reported as unmatched, and nothing is written.
 * - Rerunning is a no-op: a replaced text can never match its own find string
 *   (enforced by validateCorrections), and exact matches compare whole values.
 * - Student-written flashcards (is_custom) are never touched.
 *
 * Pure apart from the injected store, so it is tested without a database.
 */

export const CORRECTION_FIELDS = {
  Topic: ["notes", "lessons", "learning_objectives", "exam_tips", "key_terms", "misconceptions", "summary"],
  Flashcard: ["front", "back"],
  Question: ["prompt", "options", "answer", "explanation", "mark_points"],
  LessonAnswer: ["answer", "feedback"],
  Specification: ["content_note"],
};

export function validateCorrections(corrections) {
  const ids = new Set();
  for (const c of corrections) {
    if (!c.id || ids.has(c.id)) throw new Error(`Duplicate or missing correction id: ${c.id}`);
    ids.add(c.id);
    if (!c.find || typeof c.replace !== "string") throw new Error(`${c.id}: find and replace are required`);
    if (!c.topicRef && c.scope !== "specification") throw new Error(`${c.id}: needs a topicRef or the specification scope`);
    if (!c.exact && c.replace.includes(c.find)) throw new Error(`${c.id}: replacement contains its own find text, so a rerun would apply it twice`);
    if (!Number.isInteger(c.expect) || c.expect < 1) throw new Error(`${c.id}: expect must be a positive whole number`);
  }
  return true;
}

function applyToString(text, c) {
  if (c.exact) return text === c.find ? c.replace : text;
  return text.includes(c.find) ? text.split(c.find).join(c.replace) : text;
}

function replaceDeep(value, c) {
  if (typeof value === "string") return applyToString(value, c);
  if (Array.isArray(value)) return value.map((v) => replaceDeep(v, c));
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, replaceDeep(v, c)]));
  }
  return value;
}

function containsDeep(value, c) {
  if (typeof value === "string") return c.exact ? value === c.replace : value.includes(c.replace);
  if (Array.isArray(value)) return value.some((v) => containsDeep(v, c));
  if (value && typeof value === "object") return Object.values(value).some((v) => containsDeep(v, c));
  return false;
}

/** Every record in scope, as [entity, record, topicRef|"specification"]. */
function scopedRecords(snapshot, specId) {
  const topics = snapshot.topics.filter((t) => t.specification_id === specId);
  const refById = Object.fromEntries(topics.map((t) => [t.id, t.spec_ref]));
  const out = topics.map((t) => ["Topic", t, t.spec_ref]);
  for (const c of snapshot.flashcards) if (refById[c.topic_id] && !c.is_custom) out.push(["Flashcard", c, refById[c.topic_id]]);
  for (const q of snapshot.questions) if (refById[q.topic_id]) out.push(["Question", q, refById[q.topic_id]]);
  for (const a of snapshot.lessonAnswers) if (refById[a.topic_id]) out.push(["LessonAnswer", a, refById[a.topic_id]]);
  if (snapshot.specification?.id === specId) out.push(["Specification", snapshot.specification, "specification"]);
  return out;
}

const applies = (c, entity, ref) =>
  (c.scope === "specification" ? ref === "specification" : c.topicRef === ref) && (!c.entities || c.entities.includes(entity));

/** Works out every field change without writing anything. */
export function planCorrections(snapshot, specId, corrections) {
  validateCorrections(corrections);
  const hits = Object.fromEntries(corrections.map((c) => [c.id, 0]));
  const present = Object.fromEntries(corrections.map((c) => [c.id, false]));
  const updates = [];

  for (const [entity, record, ref] of scopedRecords(snapshot, specId)) {
    const patch = {};
    for (const field of CORRECTION_FIELDS[entity]) {
      if (record[field] === undefined) continue;
      let value = record[field];
      for (const c of corrections) {
        if (!applies(c, entity, ref)) continue;
        const next = replaceDeep(value, c);
        if (JSON.stringify(next) !== JSON.stringify(value)) {
          hits[c.id] += 1;
          value = next;
        }
        if (containsDeep(value, c)) present[c.id] = true;
      }
      if (JSON.stringify(value) !== JSON.stringify(record[field])) patch[field] = value;
    }
    if (Object.keys(patch).length) updates.push({ entity, id: record.id, patch });
  }

  const status = corrections.map((c) => ({
    id: c.id,
    hits: hits[c.id],
    expect: c.expect,
    state: hits[c.id] > 0 ? (hits[c.id] === c.expect ? "pending" : "mismatch") : present[c.id] ? "applied" : "unmatched",
  }));
  const blocked = status.filter((s) => s.state === "mismatch" || s.state === "unmatched");
  return { updates, status, blocked };
}

/**
 * Plans, refuses to write if anything is blocked, writes only changed fields,
 * then reloads and confirms a second plan has nothing left to do.
 */
export async function runCorrections(store, specId, corrections, { dryRun = false } = {}) {
  const plan = planCorrections(await store.load(), specId, corrections);
  if (plan.blocked.length) return { ok: false, written: 0, ...plan };
  if (dryRun) return { ok: true, written: 0, dryRun: true, ...plan };
  for (const u of plan.updates) await store.update(u.entity, u.id, u.patch);
  const after = planCorrections(await store.load(), specId, corrections);
  return {
    ok: after.updates.length === 0 && after.blocked.length === 0,
    written: plan.updates.length,
    updates: plan.updates.map((u) => ({ entity: u.entity, id: u.id, fields: Object.keys(u.patch) })),
    status: plan.status,
    after: after.status,
  };
}