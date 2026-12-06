import { Link } from "@tanstack/react-router";
import { CalendarClock, Clock } from "lucide-react";
import { ExamStatusBadge, Pill } from "@/components/app/Badges";
import { daysUntil, formatDate } from "@/lib/study";

export default function ExamCard({ exam, showSubject = true, href }) {
  const days = daysUntil(exam.exam_date);
  const confirmed = exam.status === "confirmed" && exam.exam_date;

  const inner = (
    <div className="border border-border bg-card p-4 transition-colors hover:border-slate-400">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          {showSubject && (
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-slate-500">{exam.subject_name}</p>
          )}
          <p className="mt-0.5 truncate text-[0.875rem] font-semibold text-ink">{exam.paper}</p>
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            <Pill className="bg-surface text-slate-600 ring-border">
              {exam.awarding_body}
              {exam.spec_code ? ` ${exam.spec_code}` : ""}
            </Pill>
            <Pill className="bg-surface text-slate-600 ring-border">{exam.series}</Pill>
          </div>
        </div>
        {confirmed ? (
          <div className="shrink-0 rounded-md bg-ink px-2.5 py-1.5 text-center text-white">
            <p className="font-display text-[1.0625rem] font-semibold leading-none">{days}</p>
            <p className="mt-1 text-[9px] uppercase tracking-[0.12em] text-slate-400">days</p>
          </div>
        ) : (
          <ExamStatusBadge status={exam.status} />
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-border pt-2.5 text-[11.5px] text-slate-500">
        <span className="flex items-center gap-1">
          <CalendarClock className="h-3.5 w-3.5" aria-hidden="true" />
          {exam.exam_date ? formatDate(exam.exam_date) : "Date not yet confirmed"}
        </span>
        {exam.start_time && (
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {exam.start_time}
            {exam.duration_minutes ? ` · ${Math.floor(exam.duration_minutes / 60)}h ${exam.duration_minutes % 60 ? `${exam.duration_minutes % 60}m` : ""}` : ""}
          </span>
        )}
        {exam.duration_minutes && !exam.start_time && (
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {Math.floor(exam.duration_minutes / 60)}h{exam.duration_minutes % 60 ? ` ${exam.duration_minutes % 60}m` : ""}
          </span>
        )}
      </div>
    </div>
  );

  if (href) return <Link to={href}>{inner}</Link>;
  return inner;
}