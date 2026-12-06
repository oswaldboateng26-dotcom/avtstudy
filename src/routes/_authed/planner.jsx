import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { CalendarDays, Loader2, RefreshCw, Timer } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import { useStudy } from "@/hooks/useStudy";
import { asItems, todayISO } from "@/lib/study";
import { buildPlan } from "@/lib/plan";
import { logStudy } from "@/lib/session";
import PlanTaskList from "@/components/app/PlanTaskList";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_authed/planner")({
  component: PlannerPage,
});

const MINUTES = [15, 30, 45, 60, 90];

function PlannerPage() {
  const { user, profile, enrolments } = useStudy();
  const queryClient = useQueryClient();
  const [plan, setPlan] = useState([]);
  const [busy, setBusy] = useState(false);

  const specIds = enrolments.map((e) => e.specification_id);
  const specKey = specIds.join(",");

  const { data, isLoading, refetch } = useQuery({
    queryKey: ["planner", user?.id, specKey],
    enabled: !!user && enrolments.length > 0,
    queryFn: async () => {
      const [planPage, topicPage, progressPage, sessionPage] = await Promise.all([
        base44.entities.PlanItem.filter({ user_id: user.id, plan_date: todayISO() }, { limit: 20 }),
        base44.entities.Topic.filter({ specification_id: { $in: specIds } }, { limit: 400 }),
        base44.entities.TopicProgress.filter({ user_id: user.id }, { limit: 500 }),
        base44.entities.StudySession.filter({ user_id: user.id }, { sort: "-created_date", limit: 100 }),
      ]);
      return {
        items: asItems(planPage),
        topics: asItems(topicPage),
        progress: asItems(progressPage),
        sessions: asItems(sessionPage),
      };
    },
  });

  useEffect(() => {
    if (data) setPlan(data.items);
  }, [data]);

  const rebuild = async () => {
    setBusy(true);
    try {
      await base44.entities.PlanItem.deleteMany({ user_id: user.id, plan_date: todayISO() });
      const built = buildPlan({
        enrolments,
        topics: data?.topics || [],
        progress: data?.progress || [],
        dailyMinutes: profile?.daily_minutes || 30,
      });
      if (built.length) {
        await base44.entities.PlanItem.bulkCreate(built.map((b) => ({ ...b, user_id: user.id })));
      }
      await refetch();
    } finally {
      setBusy(false);
    }
  };

  const setMinutes = async (value) => {
    if (!profile?.id) return;
    await base44.entities.StudentProfile.update(profile.id, { daily_minutes: Number(value) });
    queryClient.invalidateQueries({ queryKey: ["study"] });
    await rebuild();
  };

  const toggle = async (item) => {
    const next = !item.done;
    setPlan((p) => p.map((i) => (i.id === item.id ? { ...i, done: next } : i)));
    await base44.entities.PlanItem.update(item.id, { done: next });
    if (next) {
      await logStudy({
        userId: user.id,
        profile,
        enrolment: enrolments.find((e) => e.id === item.enrolment_id),
        topic: { id: item.topic_id },
        activity: item.activity,
        minutes: item.minutes,
        xp: 10,
      });
      queryClient.invalidateQueries({ queryKey: ["study"] });
      refetch();
    }
  };

  const weekMinutes = (data?.sessions || [])
    .filter((s) => {
      const d = new Date();
      d.setDate(d.getDate() - 6);
      return s.session_date >= d.toISOString().slice(0, 10);
    })
    .reduce((sum, s) => sum + (s.minutes || 0), 0);

  const totalMinutes = plan.reduce((sum, p) => sum + (p.minutes || 0), 0);
  const doneMinutes = plan.filter((p) => p.done).reduce((sum, p) => sum + (p.minutes || 0), 0);

  if (!enrolments.length) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
        <CalendarDays className="mx-auto h-6 w-6 text-slate-400" aria-hidden="true" />
        <p className="mt-2 text-[0.9375rem] font-semibold text-slate-900">Add a subject first</p>
        <p className="mt-1 text-[0.8125rem] text-slate-600">Your plan is built from the topics you are studying.</p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-[1.5rem] font-semibold text-slate-900">Revision planner</h1>
          <p className="mt-1 text-[0.875rem] text-slate-600">
            Built from what is due for review, what you have marked as needing practice, and what has gone stale.
          </p>
        </div>
        <Button onClick={rebuild} disabled={busy} variant="outline" className="h-10 rounded-full">
          {busy ? <Loader2 className="mr-1.5 h-4 w-4 animate-spin" aria-hidden="true" /> : <RefreshCw className="mr-1.5 h-4 w-4" aria-hidden="true" />}
          Rebuild today&apos;s plan
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="label-meta">Today</p>
          <p className="mt-1 font-display text-2xl font-semibold text-slate-900">
            {doneMinutes} / {totalMinutes} min
          </p>
          <p className="text-[11px] text-slate-500">{plan.filter((p) => p.done).length} of {plan.length} tasks done</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="label-meta">Last 7 days</p>
          <p className="mt-1 font-display text-2xl font-semibold text-slate-900">{weekMinutes} min</p>
          <p className="text-[11px] text-slate-500">Total logged revision time</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="label-meta">Daily availability</p>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {MINUTES.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMinutes(m)}
                className={
                  "h-8 rounded-full border px-2.5 text-[11.5px] font-semibold " +
                  (Number(profile?.daily_minutes) === m
                    ? "border-primary bg-primary text-white"
                    : "border-slate-200 bg-white text-slate-700 hover:border-slate-300")
                }
              >
                {m}m
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-[1.0625rem] font-semibold text-slate-900">Today&apos;s tasks</h2>
          <span className="flex items-center gap-1 text-[11px] font-medium text-slate-500">
            <Timer className="h-3.5 w-3.5" aria-hidden="true" />
            {totalMinutes} min planned
          </span>
        </div>
        <div className="mt-3">
          {isLoading ? (
            <div className="flex h-32 items-center justify-center">
              <Loader2 className="h-5 w-5 animate-spin text-slate-400" aria-hidden="true" />
            </div>
          ) : (
            <PlanTaskList items={plan} onToggle={toggle} emptyMessage="Nothing to schedule yet — open a topic to start building history." />
          )}
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="text-[1.0625rem] font-semibold text-slate-900">Recent sessions</h2>
        {(data?.sessions || []).length ? (
          <ul className="mt-3 divide-y divide-slate-100">
            {data.sessions.slice(0, 8).map((s) => (
              <li key={s.id} className="flex items-center justify-between gap-3 py-2.5">
                <div className="min-w-0">
                  <p className="truncate text-[0.8125rem] font-medium text-slate-800">{s.subject_name || "Study session"}</p>
                  <p className="text-[11px] capitalize text-slate-500">
                    {s.activity} · {s.session_date}
                  </p>
                </div>
                <span className="shrink-0 text-[11.5px] font-semibold text-slate-600">{s.minutes} min</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-[0.8125rem] text-slate-500">No sessions logged yet.</p>
        )}
      </div>
    </div>
  );
}