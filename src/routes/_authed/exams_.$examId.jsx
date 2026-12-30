import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, CalendarClock, Clock, ExternalLink, Loader2, ShieldCheck } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { daysUntil, formatDate, formatTime } from "@/lib/study";
import { ExamStatusBadge, Pill } from "@/components/app/Badges";

export const Route = createFileRoute("/_authed/exams_/$examId")({
  component: ExamDetailPage,
});

function ExamDetailPage() {
  const { examId } = Route.useParams();

  const { data: exam, isLoading, isError } = useQuery({
    queryKey: ["exam", examId],
    queryFn: async () => {
      try {
        return await base44.entities.ExamEntry.get(examId);
      } catch (error) {
        if (error.status === 404) return null;
        throw error;
      }
    },
  });

  if (isLoading) {
    return (
      <div className="flex h-48 items-center justify-center">
        <Loader2 className="h-5 w-5 animate-spin text-slate-500" aria-hidden="true" />
      </div>
    );
  }

  if (isError || !exam) {
    return (
      <div className="mx-auto max-w-xl rounded-lg border border-dashed border-border bg-card p-8 text-center">
        <p className="text-[0.9375rem] font-semibold text-ink">That paper could not be found</p>
        <p className="mt-1 text-[0.8125rem] text-slate-600">It may have been removed from the timetable.</p>
        <Link to="/exams" className="mt-4 inline-block text-[0.8125rem] font-semibold text-ink underline underline-offset-2">
          Back to the timetable
        </Link>
      </div>
    );
  }

  const days = daysUntil(exam.exam_date);
  const duration = exam.duration_minutes
    ? `${Math.floor(exam.duration_minutes / 60)}h${exam.duration_minutes % 60 ? ` ${exam.duration_minutes % 60}m` : ""}`
    : null;

  const rows = [
    {
      label: "Date",
      value: exam.exam_date
        ? formatDate(exam.exam_date, {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
            timeZone: "Europe/London",
          })
        : "Not yet confirmed",
    },
    { label: "Start time", value: formatTime(exam.start_time) || "Not published" },
    { label: "Duration", value: duration || "Not published" },
    { label: "Series", value: exam.series || "—" },
    { label: "Paper code", value: exam.paper_code || "—" },
    { label: "Time zone", value: exam.timezone || "Europe/London" },
  ];

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <Link to="/exams" className="inline-flex items-center gap-1.5 text-[0.8125rem] font-semibold text-slate-600 hover:text-ink">
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        Examination timetable
      </Link>

      <div className="rounded-2xl border border-border bg-card p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[0.8125rem] font-semibold text-slate-600">{exam.subject_name}</p>
            <h1 className="mt-1 font-display text-[clamp(1.5rem,3vw,2rem)] font-semibold leading-tight text-ink">{exam.paper}</h1>
            <div className="mt-2 flex flex-wrap items-center gap-1.5">
              <Pill className="bg-secondary text-ink ring-border">
                {exam.awarding_body}
                {exam.spec_code ? ` ${exam.spec_code}` : ""}
              </Pill>
              <ExamStatusBadge status={exam.status} />
            </div>
          </div>
          {exam.exam_date && days != null && (
            <div className="rounded-xl bg-ink px-4 py-3 text-center">
              <p className="font-display text-2xl font-semibold leading-none text-white">{days}</p>
              <p className="mt-1 text-[10px] uppercase tracking-wider text-slate-300">days to go</p>
            </div>
          )}
        </div>

        <dl className="mt-5 divide-y divide-border border-t border-border">
          {rows.map((row) => (
            <div key={row.label} className="flex flex-wrap items-baseline justify-between gap-2 py-2.5">
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">{row.label}</dt>
              <dd className="text-[0.875rem] font-medium text-ink">{row.value}</dd>
            </div>
          ))}
        </dl>

        <Link
          to="/exam-prep"
          search={{ spec: exam.specification_id, paper: exam.paper }}
          className="mt-4 inline-flex h-10 items-center rounded-md bg-action px-5 text-[0.8125rem] font-semibold text-action-foreground hover:bg-action/90"
        >
          Prepare for this paper
        </Link>
      </div>

      <div className="rounded-2xl border border-border bg-card p-6">
        <h2 className="flex items-center gap-2 text-[0.9375rem] font-semibold text-ink">
          <ShieldCheck className="h-4 w-4 text-slate-500" aria-hidden="true" />
          Where this date comes from
        </h2>
        <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-slate-600">
          Dates are read from the awarding organisation&apos;s published timetable. A provisional date has been announced but
          not finalised, and an unconfirmed paper has no published date yet. Always check the official timetable before
          booking travel or appointments.
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-3 text-[0.8125rem]">
          {exam.source_url ? (
            <a
              href={exam.source_url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-ink underline underline-offset-2"
            >
              Official timetable
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : (
            <span className="text-slate-500">No source link recorded yet.</span>
          )}
          <span className="flex items-center gap-1.5 text-slate-500">
            <CalendarClock className="h-3.5 w-3.5" aria-hidden="true" />
            Last checked {exam.last_verified ? formatDate(exam.last_verified) : "—"}
          </span>
          {exam.start_time && (
            <span className="flex items-center gap-1.5 text-slate-500">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {formatTime(exam.start_time)}
            </span>
          )}
        </div>
      </div>

      {Array.isArray(exam.history) && exam.history.length > 0 && (
        <div className="rounded-2xl border border-border bg-card p-6">
          <h2 className="text-[0.9375rem] font-semibold text-ink">Date changes</h2>
          <ul className="mt-2 space-y-1.5">
            {exam.history.map((h, i) => (
              <li key={`${h.to}-${i}`} className="text-[0.8125rem] text-slate-600">
                {h.from ? `${formatDate(h.from)} → ` : "Added "}
                {formatDate(h.to)} · recorded {formatDate(h.date)}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}