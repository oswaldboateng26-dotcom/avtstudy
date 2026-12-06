import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { CalendarClock, ExternalLink, Loader2 } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import { useStudy } from "@/hooks/useStudy";
import { asItems, daysUntil, formatDate } from "@/lib/study";
import ExamCard from "@/components/app/ExamCard";

export const Route = createFileRoute("/_authed/exams")({
  component: ExamsPage,
});

function ExamsPage() {
  const { user, enrolments } = useStudy();
  const [filter, setFilter] = useState("");

  const specIds = enrolments.map((e) => e.specification_id);
  const specKey = specIds.join(",");

  const { data, isLoading } = useQuery({
    queryKey: ["exams", user?.id, specKey],
    enabled: !!user && specIds.length > 0,
    queryFn: async () => {
      const page = await base44.entities.ExamEntry.filter({ specification_id: { $in: specIds } }, { limit: 200 });
      return asItems(page);
    },
  });

  const exams = useMemo(() => {
    const list = (data || []).filter((e) => !filter || e.specification_id === filter);
    const dated = list.filter((e) => e.exam_date).sort((a, b) => a.exam_date.localeCompare(b.exam_date));
    const undated = list.filter((e) => !e.exam_date).sort((a, b) => (a.sort_order || 0) - (b.sort_order || 0));
    return { dated, undated };
  }, [data, filter]);

  const next = exams.dated[0];
  const nextDays = next ? daysUntil(next.exam_date) : null;

  if (!enrolments.length) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
        <CalendarClock className="mx-auto h-6 w-6 text-slate-400" aria-hidden="true" />
        <p className="mt-2 text-[0.9375rem] font-semibold text-slate-900">Add a subject first</p>
        <p className="mt-1 text-[0.8125rem] text-slate-600">Your timetable is built from your specifications.</p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-[1.5rem] font-semibold text-slate-900">Examination timetable</h1>
          <p className="mt-1 max-w-2xl text-[0.875rem] text-slate-600">
            Paper-specific dates for your specifications. A date appears as confirmed only when the awarding organisation has
            published it — nothing here is estimated.
          </p>
        </div>
        <label className="block">
          <span className="label-meta">Subject</span>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="mt-1 h-10 w-full min-w-[200px] rounded-lg border border-slate-200 bg-white px-3 text-[0.8125rem] focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          >
            <option value="">All my subjects</option>
            {enrolments.map((e) => (
              <option key={e.specification_id} value={e.specification_id}>
                {e.subject_name}
              </option>
            ))}
          </select>
        </label>
      </div>

      {next && nextDays != null && (
        <div className="rounded-2xl bg-slate-900 p-6">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Next examination</p>
          <div className="mt-1 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-display text-[1.5rem] font-semibold text-white">
                {next.subject_name} — {next.paper}
              </p>
              <p className="mt-1 text-[0.8125rem] text-slate-300">
                {formatDate(next.exam_date)}
                {next.start_time ? ` · ${next.start_time}` : ""} · {next.awarding_body}
                {next.spec_code ? ` ${next.spec_code}` : ""}
              </p>
            </div>
            <div className="rounded-xl bg-white/10 px-4 py-3 text-center">
              <p className="font-display text-2xl font-semibold text-white">{nextDays}</p>
              <p className="text-[10px] uppercase tracking-wider text-slate-300">days to go</p>
            </div>
          </div>
        </div>
      )}

      {isLoading ? (
        <div className="flex h-48 items-center justify-center">
          <Loader2 className="h-5 w-5 animate-spin text-slate-400" aria-hidden="true" />
        </div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-2">
          <section className="rounded-2xl border border-slate-200 bg-white p-5">
            <h2 className="text-[0.9375rem] font-semibold text-slate-900">Confirmed dates</h2>
            <div className="mt-3 space-y-2">
              {exams.dated.length ? (
                exams.dated.map((exam) => <ExamCard key={exam.id} exam={exam} />)
              ) : (
                <p className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 text-[0.8125rem] leading-relaxed text-slate-600">
                  No confirmed dates recorded yet for your specifications. When the official timetable is published, an
                  administrator adds the paper and its date, and the countdown starts here.
                </p>
              )}
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-5">
            <h2 className="text-[0.9375rem] font-semibold text-slate-900">Awaiting a published date</h2>
            <div className="mt-3 space-y-2">
              {exams.undated.length ? (
                exams.undated.map((exam) => <ExamCard key={exam.id} exam={exam} />)
              ) : (
                <p className="text-[0.8125rem] text-slate-500">Every paper for your subjects has a date.</p>
              )}
            </div>
          </section>
        </div>
      )}

      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="text-[0.9375rem] font-semibold text-slate-900">Where dates come from</h2>
        <p className="mt-1.5 max-w-3xl text-[0.8125rem] leading-relaxed text-slate-600">
          Dates are taken from the awarding organisation&apos;s published timetable and recorded against the exact specification
          and paper. A date marked provisional has been announced but not finalised. Check the official timetable before making
          travel or appointment plans.
        </p>
        <a
          href="https://www.gov.uk/government/collections/exam-timetables"
          target="_blank"
          rel="noreferrer"
          className="mt-3 inline-flex items-center gap-1.5 text-[0.8125rem] font-semibold text-primary hover:underline"
        >
          Official exam timetable information
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}