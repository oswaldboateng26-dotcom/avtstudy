/**
 * The rules behind a teacher's class, kept as pure functions so they are tested
 * directly rather than inferred from a screen or a server handler.
 *
 * Two rules matter more than the rest:
 *
 * 1. Access fails closed. A teacher sees a student's progress only when the
 *    class is theirs, the membership is active and consent was recorded. A
 *    missing field refuses rather than grants.
 * 2. A student shares a fixed, named list of facts. Everything else — email,
 *    date of birth, country, school, assistant conversations, raw sessions —
 *    never leaves the server, whatever a caller asks for.
 */
import { TOPIC_STATUS } from "@/lib/progressDisplay";

/** The version of the sharing notice a student agrees to. Bump it when the wording changes. */
export const CLASS_NOTICE_VERSION = "class-sharing-2026-12b";

export const CLASS_STATUS = { ACTIVE: "active", ARCHIVED: "archived" };
export const MEMBERSHIP_STATUS = { ACTIVE: "active", LEFT: "left", REMOVED: "removed" };

/** What a teacher may see about a student who has joined their class. Nothing else. */
export const SHARED_WITH_TEACHER = [
  "Your display name (first name and surname initial)",
  "When you joined the class",
  "How many topics you have studied and how many minutes you have revised",
  "How many flashcards you have reviewed",
  "Your practice question accuracy",
  "The last time you studied",
];

/** Shown next to the list above, so the limits are explicit rather than implied. */
export const NOT_SHARED = [
  "Your email address or sign-in details",
  "Your date of birth, country or school",
  "Your study assistant conversations",
  "Your individual study sessions and timestamps",
];

/** Who sees the list above, stated before the student agrees to it. */
export const NOTICE_AUDIENCE = [
  "Only the teacher of this class can see these figures.",
  "They can see them only while you are a member of this class.",
];

// Crockford base32: no I, L, O or U, so a code read aloud or copied by hand
// cannot turn into a different valid code.
const CROCKFORD = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
export const JOIN_CODE_LENGTH = 8;

/** Uppercases, drops separators and folds the easily confused characters. */
export function normaliseJoinCode(raw) {
  if (typeof raw !== "string") return "";
  return raw
    .toUpperCase()
    .replace(/[^0-9A-Z]/g, "")
    .replace(/O/g, "0")
    .replace(/[IL]/g, "1");
}

export function isJoinCodeFormat(code) {
  if (typeof code !== "string" || code.length !== JOIN_CODE_LENGTH) return false;
  return [...code].every((character) => CROCKFORD.includes(character));
}

/** Clamps what a teacher may ask for, so a code can never be unlimited or eternal. */
export function joinCodeOptions(input = {}) {
  const days = Number.isInteger(input.expires_in_days) ? input.expires_in_days : 14;
  const uses = Number.isInteger(input.max_uses) ? input.max_uses : 60;
  return {
    expires_in_days: Math.min(30, Math.max(1, days)),
    max_uses: Math.min(200, Math.max(1, uses)),
  };
}

/** Why a code cannot be used, or null when it can. */
export function joinCodeProblem({ code, now = Date.now() } = {}) {
  if (!code) return "missing";
  if (code.revoked) return "revoked";
  const expiry = new Date(code.expires_at || 0).getTime();
  if (!Number.isFinite(expiry) || expiry <= now) return "expired";
  if ((code.uses || 0) >= (code.max_uses || 0)) return "exhausted";
  return null;
}

/**
 * A join code as a teacher may see it.
 *
 * The keyed hash is deliberately absent: nothing outside the server needs it, and
 * this projection is the only shape that ever reaches the browser. The state is
 * derived from the same rule the redemption path uses, so a code shown as active
 * is one that would actually work.
 */
export function joinCodeProjection(record = {}, now = Date.now()) {
  if (!record?.id) return null;

  return {
    id: record.id,
    expires_at: record.expires_at || "",
    max_uses: record.max_uses || 0,
    uses: record.uses || 0,
    last_used_at: record.last_used_at || "",
    created_date: record.created_date || "",
    state: joinCodeProblem({ code: record, now }) || "active",
  };
}

export const JOIN_CODE_PROBLEM_MESSAGE = {
  missing: "That code is not recognised.",
  revoked: "That code has been withdrawn by the teacher.",
  expired: "That code has expired. Ask your teacher for a new one.",
  exhausted: "That code has been used the maximum number of times. Ask your teacher for a new one.",
};

/** Consent must be explicit and against the current notice. */
export function consentProblem({ consent, consent_version } = {}) {
  if (consent !== true) return "consent_required";
  if (consent_version !== CLASS_NOTICE_VERSION) return "notice_changed";
  return null;
}

export const CONSENT_PROBLEM_MESSAGE = {
  consent_required: "You need to confirm what your teacher can see before joining.",
  notice_changed: "The sharing notice has been updated. Read it again and confirm.",
};

/**
 * Ownership. A record that is missing and a record that belongs to another
 * teacher are the same answer, so a class id cannot be used to discover which
 * ids exist.
 */
export function ownershipProblem({ teacherUserId, record } = {}) {
  if (!record) return "missing";
  if (!teacherUserId || record.teacher_user_id !== teacherUserId) return "missing";
  return null;
}

/** The single check every per-student read passes through. */
export function canViewMemberProgress({ teacherUserId, klass, membership } = {}) {
  if (!klass || klass.teacher_user_id !== teacherUserId) return false;
  if (!membership || membership.class_id !== klass.id) return false;
  if (membership.status !== MEMBERSHIP_STATUS.ACTIVE) return false;
  return Boolean(membership.consent_at);
}

/** First name and surname initial — never an email, never a full surname. */
export function studentDisplayName(profile) {
  const first = String(profile?.first_name || "").trim();
  const last = String(profile?.last_name || "").trim();
  if (!first) return "Student";
  return last ? `${first} ${last.slice(0, 1).toUpperCase()}` : first;
}

/*
 * The status progression, taken from the app's single declared set of statuses
 * rather than restated here: not_started → learning → needs_practice →
 * confident → mastered. An unrecognised value is treated as not_started, the
 * same fallback `topicStatus()` uses.
 */
const STATUS_PROGRESSION = Object.keys(TOPIC_STATUS);

function normaliseStatus(status) {
  return STATUS_PROGRESSION.includes(status) ? status : "not_started";
}

function statusRank(status) {
  return STATUS_PROGRESSION.indexOf(normaliseStatus(status));
}

/**
 * Collapses duplicate rows for one topic into a single row.
 *
 * A topic can hold more than one TopicProgress row when two writes race: the
 * writers read before they write, so two calls arriving together can both create
 * one. The teacher's view shows one line per topic, so the counters are summed,
 * the most advanced status wins and the latest study date is kept. A row with no
 * topic id is never merged on a guess.
 */
export function mergeTopicRows(rows = []) {
  const merged = new Map();

  for (const row of rows) {
    const key = row?.topic_id || row?.id;
    if (!key) continue;

    const current = merged.get(key);
    if (!current) {
      merged.set(key, { ...row, status: normaliseStatus(row.status) });
      continue;
    }

    merged.set(key, {
      ...current,
      status: statusRank(row.status) > statusRank(current.status) ? normaliseStatus(row.status) : current.status,
      minutes_studied: (current.minutes_studied || 0) + (row.minutes_studied || 0),
      cards_reviewed: (current.cards_reviewed || 0) + (row.cards_reviewed || 0),
      questions_attempted: (current.questions_attempted || 0) + (row.questions_attempted || 0),
      questions_correct: (current.questions_correct || 0) + (row.questions_correct || 0),
      last_studied: (row.last_studied || "") > (current.last_studied || "") ? row.last_studied : current.last_studied,
    });
  }

  return [...merged.values()];
}

/** Reduces a student's topic rows to the aggregates a teacher may see. */
export function summariseTopicRows(rows = []) {
  const totals = rows.reduce(
    (acc, row) => ({
      minutes: acc.minutes + (row.minutes_studied || 0),
      cards: acc.cards + (row.cards_reviewed || 0),
      attempted: acc.attempted + (row.questions_attempted || 0),
      correct: acc.correct + (row.questions_correct || 0),
      studied: acc.studied + (row.status && row.status !== "not_started" ? 1 : 0),
    }),
    { minutes: 0, cards: 0, attempted: 0, correct: 0, studied: 0 },
  );

  const last = rows.reduce(
    (latest, row) => (row.last_studied && row.last_studied > latest ? row.last_studied : latest),
    "",
  );

  return {
    minutes: totals.minutes,
    cards_reviewed: totals.cards,
    topics_studied: totals.studied,
    accuracy: totals.attempted ? Math.round((totals.correct / totals.attempted) * 100) : null,
    last_studied: last,
  };
}

/** The whitelist. Every field a teacher receives is named here and nowhere else. */
export function memberSummary({ profile, stats } = {}) {
  const summary = stats || {};
  return {
    display_name: studentDisplayName(profile),
    minutes: summary.minutes || 0,
    topics_studied: summary.topics_studied || 0,
    cards_reviewed: summary.cards_reviewed || 0,
    accuracy: typeof summary.accuracy === "number" ? summary.accuracy : null,
    last_studied: summary.last_studied || "",
  };
}

export function topicProjection(row = {}) {
  return {
    topic_title: row.topic_title || "",
    status: row.status || "not_started",
    questions_attempted: row.questions_attempted || 0,
    questions_correct: row.questions_correct || 0,
    cards_reviewed: row.cards_reviewed || 0,
    minutes_studied: row.minutes_studied || 0,
    last_studied: row.last_studied || "",
  };
}

export function classProjection(record, memberCount = 0) {
  if (!record) return null;
  return {
    id: record.id,
    name: record.name || "",
    subject_name: record.subject_name || "",
    year_group: record.year_group || "",
    status: record.status || CLASS_STATUS.ACTIVE,
    created_date: record.created_date || "",
    member_count: memberCount || 0,
  };
}

export function membershipProjection(record) {
  if (!record) return null;
  return {
    class_id: record.class_id || "",
    class_name: record.class_name || "",
    joined_date: record.joined_date || "",
    consent_version: record.consent_version || "",
  };
}