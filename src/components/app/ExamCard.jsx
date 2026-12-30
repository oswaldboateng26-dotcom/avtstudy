import { Link } from "@tanstack/react-router";
import { CalendarClock, Clock } from "lucide-react";
import { ExamStatusBadge, Pill } from "@/components/app/Badges";
import { daysUntil, formatDate, formatTime } from "@/lib/study";

export default function ExamCard({ exam, showSubject = true }) {
  const days = daysUntil(exam.exam_date);
  const confirmed = exam.status === "confirmed" && exam.exam_date;

  const inner = (
    <div className="rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          {showSubject && <p className="text-[0.8125rem] font-semibold text-slate-900">{exam.subject_name}</p>}
          <p className="truncate text-[0.8125rem] font-medium text-slate-700">{exam.paper}</p>
          <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
            <Pill className="bg-slate-100 text-slate-600 ring-slate-200">
              {exam.awarding_body}
              {exam.spec_code ? ` ${exam.spec_code}` : ""}
            </Pill>
            <Pill className="bg-slate-100 text-slate-600 ring-slate-200">{exam.series}</Pill>
          </div>
        </div>
        {confirmed ? (
          <div className="shrink-0 rounded-lg bg-slate-900 px-2.5 py-1.5 text-center text-white">
            <p className="font-display text-lg font-semibold leading-none">{days}</p>
            <p className="mt-0.5 text-[10px] uppercase tracking-wider text-slate-300">days</p>
          </div>
        ) : (
          <ExamStatusBadge status={exam.status} />
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11.5px] text-slate-500">
        <span className="flex items-center gap-1">
          <CalendarClock className="h-3.5 w-3.5" aria-hidden="true" />
          {exam.exam_date ? formatDate(exam.exam_date) : "Date not yet confirmed"}
        </span>
        {exam.start_time && (
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {formatTime(exam.start_time)}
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

  return (
    <Link to="/exams/$examId" params={{ examId: exam.id }} className="block">
      {inner}
    </Link>
  );
}