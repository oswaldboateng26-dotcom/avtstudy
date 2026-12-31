export const QUALIFICATION_LABELS = {
  a_level: "A Level",
  t_level: "T Level",
  v_level: "V Level",
};

export const QUALIFICATION_TONE = {
  a_level: "bg-primary/10 text-primary ring-primary/20",
  t_level: "bg-vlevel/10 text-vlevel ring-vlevel/20",
  v_level: "bg-slate-100 text-slate-600 ring-slate-200",
};

export const TOPIC_STATUS = {
  not_started: { label: "Not started", tone: "bg-slate-100 text-slate-600 ring-slate-200", dot: "bg-slate-300" },
  learning: { label: "Learning", tone: "bg-blue-50 text-blue-700 ring-blue-200", dot: "bg-blue-500" },
  needs_practice: { label: "Needs practice", tone: "bg-amber-50 text-amber-800 ring-amber-200", dot: "bg-amber-500" },
  confident: { label: "Confident", tone: "bg-emerald-50 text-emerald-800 ring-emerald-200", dot: "bg-emerald-500" },
  mastered: { label: "Mastered", tone: "bg-emerald-600/10 text-emerald-900 ring-emerald-300", dot: "bg-emerald-700" },
};

export const VERIFICATION = {
  not_researched: { label: "Not researched", tone: "bg-slate-100 text-slate-600 ring-slate-200" },
  research_in_progress: { label: "Research in progress", tone: "bg-amber-50 text-amber-800 ring-amber-200" },
  draft_created: { label: "Draft created", tone: "bg-amber-50 text-amber-800 ring-amber-200" },
  awaiting_verification: { label: "Awaiting verification", tone: "bg-amber-50 text-amber-800 ring-amber-200" },
  verified: { label: "Verified", tone: "bg-blue-50 text-blue-700 ring-blue-200" },
  published: { label: "Published", tone: "bg-emerald-50 text-emerald-800 ring-emerald-200" },
  needs_updating: { label: "Needs updating", tone: "bg-red-50 text-red-700 ring-red-200" },
};

export const LIFECYCLE = {
  active: { label: "Open to new students", tone: "bg-emerald-50 text-emerald-800 ring-emerald-200" },
  final_enrolment: { label: "Final enrolment", tone: "bg-amber-50 text-amber-800 ring-amber-200" },
  closed: { label: "Closed to new students", tone: "bg-slate-100 text-slate-600 ring-slate-200" },
  coming_soon: { label: "Coming soon", tone: "bg-vlevel/10 text-vlevel ring-vlevel/20" },
};

export const EXAM_STATUS = {
  confirmed: { label: "Confirmed", tone: "bg-emerald-50 text-emerald-800 ring-emerald-200" },
  provisional: { label: "Provisional", tone: "bg-amber-50 text-amber-800 ring-amber-200" },
  not_confirmed: { label: "Not yet confirmed", tone: "bg-slate-100 text-slate-600 ring-slate-200" },
};

export const ACTIVITY_LABELS = {
  learn: "Reading notes",
  flashcards: "Flashcards",
  practice: "Practice questions",
  assistant: "Study assistant",
};

/** Today in the UK, so a study day ends at midnight in summer time too. */
export function todayISO() {
  return new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/London" });
}

export function addDaysISO(days, from = todayISO()) {
  const d = new Date(`${from}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export function daysUntil(dateStr) {
  if (!dateStr) return null;
  const target = new Date(dateStr + "T00:00:00");
  if (Number.isNaN(target.getTime())) return null;
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((target - today) / 86400000);
}

export function formatDate(dateStr, opts) {
  if (!dateStr) return "—";
  const d = new Date(dateStr.length > 10 ? dateStr : dateStr + "T00:00:00");
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("en-GB", opts || { day: "numeric", month: "short", year: "numeric", timeZone: "Europe/London" });
}

/** "09:30:00" and "09:30" both read as 09:30. */
export function formatTime(time) {
  return (time || "").slice(0, 5);
}

/** Simplified SM-2 scheduling for flashcard reviews. */
export function scheduleNext(rating, prev = {}) {
  let ease = typeof prev.ease === "number" ? prev.ease : 2.5;
  let interval = typeof prev.interval_days === "number" ? prev.interval_days : 0;

  if (rating === "again") {
    interval = 0;
    ease = Math.max(1.3, ease - 0.2);
  } else if (rating === "hard") {
    interval = Math.max(1, Math.round((interval || 1) * 1.2));
    ease = Math.max(1.3, ease - 0.15);
  } else if (rating === "good") {
    interval = interval ? Math.max(1, Math.round(interval * ease)) : 1;
  } else {
    interval = interval ? Math.max(2, Math.round(interval * ease * 1.3)) : 3;
    ease = Math.min(3.2, ease + 0.15);
  }

  return { interval_days: interval, ease: Number(ease.toFixed(2)), due_date: addDaysISO(interval) };
}

/**
 * The streak a student actually holds today. It survives only if something was
 * completed yesterday or today — one missed day and it is back to zero.
 */
export function currentStreak(profile) {
  const last = profile?.last_study_date;
  if (!last) return 0;
  const today = todayISO();
  if (last === today || last === addDaysISO(-1)) return profile.streak_count || 0;
  return 0;
}

export const XP_CORRECT = 10;
export const XP_ATTEMPT = 5;
export const XP_PER_LEVEL = 250;
export const LEVEL_BONUS = 100;

/**
 * XP is earned per completed item — a question, a flashcard, a knowledge check.
 * A correct answer is worth double an attempt. Logging a session on its own
 * earns nothing, so XP reflects work done rather than time on a page.
 */
export function xpForResult(correct) {
  return correct ? XP_CORRECT : XP_ATTEMPT;
}

export function progressPercent(studied, total) {
  if (!total) return 0;
  return Math.min(100, Math.round((studied / total) * 100));
}

export function asItems(page) {
  if (!page) return [];
  return Array.isArray(page) ? page : page.items || [];
}