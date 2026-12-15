import { Link } from "@tanstack/react-router";
import { AlertCircle, Sparkles, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * What the sitting came to.
 *
 * The mark is built only from the marks the marker reported: when no question
 * returned a usable total, `percent` is null and the screen says so rather than
 * showing a zero or an assumed maximum.
 */
export default function ExamSessionSummary({ session, questionCount, subjectName, enrolmentId, onRestart }) {
  const {
    awarded = 0,
    available = 0,
    percent = null,
    counted = 0,
    missed = [],
    minutes = 0,
    xp = 0,
  } = session || {};

  return (
    <section role="status" aria-labelledby="exam-complete" className="rounded-2xl border border-border bg-card p-6">
      <p className="label-meta">Session complete</p>
      <h2 id="exam-complete" className="mt-2 font-display text-3xl font-semibold text-ink">
        {percent === null ? "No overall total" : `${percent}%`}
      </h2>

      {percent === null ? (
        <p className="mt-2 flex items-start gap-1.5 text-[0.875rem] leading-relaxed text-slate-600">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
          The marker did not return a usable total for this sitting, so no overall percentage is shown. Each
          question&apos;s own mark and feedback was given as you went.
        </p>
      ) : (
        <p className="mt-1 text-[0.9375rem] font-semibold text-ink">
          {awarded} of {available} marks
        </p>
      )}

      {/* A percentage over fewer questions than were asked must say so. */}
      {percent !== null && counted > 0 && counted < questionCount && (
        <p className="mt-1 text-[0.8125rem] leading-relaxed text-slate-600">
          From the {counted} of {questionCount} questions that returned a mark.
        </p>
      )}

      <p className="mt-1 text-[0.8125rem] text-slate-600">
        {questionCount} question{questionCount === 1 ? "" : "s"}
        {subjectName ? ` · ${subjectName}` : ""}
        {minutes > 0 ? ` · ${minutes} min` : ""}
        {xp > 0 ? ` · +${xp} XP` : ""}
      </p>

      {missed.length > 0 && (
        <div className="mt-5 rounded-md border border-deadline/40 bg-deadline/5 p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-600">
            What to work on next
          </p>
          <ul className="mt-2 space-y-2">
            {missed.slice(0, 8).map((item, i) => (
              <li
                key={`${item.prompt}-${i}`}
                className="flex gap-2 text-[0.8125rem] leading-relaxed text-slate-800"
              >
                <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-deadline" aria-hidden="true" />
                <span>
                  <span className="text-slate-500">
                    {item.prompt.length > 60 ? `${item.prompt.slice(0, 60)}…` : item.prompt}
                  </span>{" "}
                  {item.text}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <p className="mt-4 text-[0.8125rem] leading-relaxed text-slate-600">
        Every question showed its mark, the points it earned and the model answer as you went. This is a practice
        mark against the platform&apos;s own mark scheme points, not an examiner&apos;s result.
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        <Button onClick={onRestart} className="h-11 rounded-full px-5">
          <Sparkles className="mr-1.5 h-4 w-4" aria-hidden="true" />
          New set of questions
        </Button>
        {enrolmentId && (
          <Button asChild variant="outline" className="h-11 rounded-full px-5">
            <Link to="/subjects/$enrolmentId" params={{ enrolmentId }}>
              Back to the subject
            </Link>
          </Button>
        )}
      </div>
    </section>
  );
}