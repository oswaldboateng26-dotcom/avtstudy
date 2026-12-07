import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CalendarClock, ExternalLink, Loader2, RefreshCw } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useStudy } from "@/hooks/useStudy";
import { asItems, daysUntil, formatDate } from "@/lib/study";
import { syncExamDates } from "@/lib/exam-sync";
import { timetableSources } from "@/lib/examSources";
import ExamCard from "@/components/app/ExamCard";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_authed/exams")({
  component: ExamsPage,
});

function ExamsPage() {
  const { user, enrolments } = useStudy();
  const [filter, setFilter] = useState("");
  const [checking, setChecking] = useState(false);
  const [note, setNote] = useState("");

  const specIds = enrolments.map((e) => e.specification_id);
  const specKey = specIds.join(",");
  const bodies = [...new Set(enrolments.map((e) => e.awarding_body).filter(Boolean))];

  const { data, isLoading, refetch } = useQuery({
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
  const sync = useServerFn(syncExamDates);

  async function checkSources() {
    setChecking(true);
    setNote("");
    let added = 0;
    let updated = 0;
    let alreadyChecked = 0;
    try {
      for (const specId of [...new Set(specIds)]) {
        const result = await sync({ data: { specificationId: specId } });
        if (result.checked) {
          added += result.added || 0;
          updated += result.updated || 0;
        } else {
          alreadyChecked += 1;
        }
      }
      await refetch();
      if (added || updated) {
        setNote(`Checked the official timetable — ${updated} paper${updated === 1 ? "" : "s"} updated, ${added} added.`);
      } else if (alreadyChecked) {
        setNote("Already checked today. Come back tomorrow, or use the official links below.");
      } else {
        setNote("No published dates found for your series yet. The awarding organisation has not released the timetable.");
      }
    } catch {
      setNote("Could not reach the official timetable just now. Try again in a moment.");
    } finally {
      setChecking(false);
    }
  }

  if (!enrolments.length) {
    return (
      <div className="rounded-lg border border-dashed border-border bg-card p-8 text-center">
        <CalendarClock className="mx-auto h-6 w-6 text-slate-400" aria-hidden="true" />
        <p className="mt-2 text-[0.9375rem] font-semibold text-ink">Add a subject first</p>
        <p className="mt-1 text-[0.8125rem] text-slate-600">Your timetable is built from your specifications.</p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-[1.5rem] font-semibold text-ink">Examination timetable</h1>
          <p className="mt-1 max-w-2xl text-[0.875rem] text-slate-600">
            Paper-specific dates for your specifications. A date appears as confirmed only when the awarding organisation
            has published it — nothing here is estimated.
          </p>
        </div>
        <label className="block">
          <span className="label-meta">Subject</span>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="mt-1 h-10 w-full min-w-[200px] rounded-lg border border-border bg-card px-3 text-[0.8125rem] focus:border-slate-500 focus:outline-none"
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

      <div className="flex flex-wrap gap-2">
        <Link
          to="/exam-prep"
          className="inline-flex h-10 items-center rounded-lg bg-primary px-4 text-[0.8125rem] font-semibold text-primary-foreground hover:bg-primary/90"
        >
          Exam preparation — marked exam-style questions and sample papers
        </Link>
      </div>

      {next && nextDays != null && (
        <Link to="/exams/$examId" params={{ examId: next.id }} className="block rounded-lg bg-ink p-6 hover:opacity-95">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Next examination · open for details</p>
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
            <div className="rounded-lg bg-white/10 px-4 py-3 text-center">
              <p className="font-display text-2xl font-semibold text-white">{nextDays}</p>
              <p className="text-[10px] uppercase tracking-wider text-slate-300">days to go</p>
            </div>
          </div>
        </Link>
      )}

      {isLoading ? (
        <div className="flex h-48 items-center justify-center">
          <Loader2 className="h-5 w-5 animate-spin text-slate-400" aria-hidden="true" />
        </div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-2">
          <section className="rounded-lg border border-border bg-card p-5">
            <h2 className="text-[0.9375rem] font-semibold text-ink">Confirmed dates</h2>
            <div className="mt-3 space-y-2">
              {exams.dated.length ? (
                exams.dated.map((exam) => <ExamCard key={exam.id} exam={exam} />)
              ) : (
                <p className="rounded-lg border border-dashed border-border bg-surface p-4 text-[0.8125rem] leading-relaxed text-slate-600">
                  No confirmed dates recorded yet for your specifications. Use <strong>Check official sources</strong> below
                  to read the awarding organisation&apos;s published timetable — dates are only added when the source is
                  official.
                </p>
              )}
            </div>
          </section>

          <section className="rounded-lg border border-border bg-card p-5">
            <h2 className="text-[0.9375rem] font-semibold text-ink">Awaiting a published date</h2>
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

      <div className="rounded-lg border border-border bg-card p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-[0.9375rem] font-semibold text-ink">Where dates come from</h2>
            <p className="mt-1.5 max-w-3xl text-[0.8125rem] leading-relaxed text-slate-600">
              Dates are read from the awarding organisation&apos;s published timetable and recorded against the exact
              specification and paper. A date marked provisional has been announced but not finalised. Check the official
              timetable before making travel or appointment plans.
            </p>
          </div>
          <Button
            type="button"
            onClick={checkSources}
            disabled={checking}
            variant="outline"
            className="h-9 shrink-0 rounded-md border-border bg-card text-[0.8125rem] font-semibold text-ink hover:bg-secondary"
          >
            {checking ? (
              <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" aria-hidden="true" />
            ) : (
              <RefreshCw className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
            )}
            {checking ? "Checking sources" : "Check official sources"}
          </Button>
        </div>

        {note && (
          <p className="mt-3 rounded-md bg-surface px-3 py-2 text-[0.8125rem] leading-relaxed text-slate-700">{note}</p>
        )}

        <ul className="mt-4 space-y-1.5 border-t border-border pt-3">
          {timetableSources(bodies).map((source) => (
            <li key={source.url}>
              <a
                href={source.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[0.8125rem] font-medium text-slate-700 hover:text-ink hover:underline"
              >
                {source.label}
                <ExternalLink className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}