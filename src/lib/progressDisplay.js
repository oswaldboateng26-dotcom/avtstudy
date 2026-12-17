/**
 * Presentation rules for one student's progress, kept pure so they can be tested.
 * Only the aggregates the sharing notice promises are ever formatted here.
 */
import { readServerError } from "@/lib/serverError";

export const TOPIC_STATUS = {
  not_started: { label: "Not started", className: "bg-slate-100 text-slate-700 ring-slate-200" },
  learning: { label: "Learning", className: "bg-blue-50 text-blue-700 ring-blue-200" },
  needs_practice: { label: "Needs practice", className: "bg-amber-50 text-amber-900 ring-amber-200" },
  confident: { label: "Confident", className: "bg-emerald-50 text-emerald-900 ring-emerald-200" },
  mastered: { label: "Mastered", className: "bg-emerald-50 text-emerald-900 ring-emerald-200" },
};

export function topicStatus(status) {
  return TOPIC_STATUS[status] || TOPIC_STATUS.not_started;
}

export function formatLastStudied(value) {
  const time = new Date(value || 0).getTime();
  if (!Number.isFinite(time) || time <= 0) return "Not yet";

  return new Date(time).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Europe/London",
  });
}

/** Totals over the topic rows the server already returned. */
export function checkTotals(topics = []) {
  const attempted = topics.reduce((n, t) => n + (t.questions_attempted || 0), 0);
  const correct = topics.reduce((n, t) => n + (t.questions_correct || 0), 0);
  return { attempted, correct, accuracy: attempted ? Math.round((correct / attempted) * 100) : null };
}

export function hasRecordedProgress(summary, topics = []) {
  if ((summary?.topics_studied || 0) > 0) return true;
  return topics.some((t) => t.status !== "not_started" || (t.questions_attempted || 0) > 0);
}

/** A missing membership and someone else's class are the same answer: no access. */
export function isProgressDenied(error) {
  const { status } = readServerError(error);
  return status === 403 || status === 404;
}

export function progressErrorMessage(error) {
  const { status, message } = readServerError(error);

  if (status === 403) return "Your teacher account is not active, so this student's progress is not available.";
  if (status === 404) return "That student is no longer in this class. They may have left or been removed.";
  if (status === 400 && message) return message;

  return "We could not reach the server. Please try again.";
}