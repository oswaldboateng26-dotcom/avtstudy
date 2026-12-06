import { useEffect, useMemo, useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowRight, Flame, Layers, Loader2, Sparkles, Target, Timer } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useStudy } from "@/hooks/useStudy";
import { asItems, progressPercent, todayISO } from "@/lib/study";
import { logStudy } from "@/lib/session";
import ExamCard from "@/components/app/ExamCard";
import SubjectCard from "@/components/app/SubjectCard";
import PlanTaskList from "@/components/app/PlanTaskList";
import EmptyState from "@/components/app/EmptyState";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_authed/dashboard")({
  component: DashboardPage,
});

const MESSAGES = [
  "Three focused sessions beat one long one.",
  "Retrieving an answer is what makes it stick — not rereading it.",
  "Start with the topic you least want to open.",
  "A short session today keeps tomorrow's review easy.",
  "You do not need to finish everything. You need to start something.",
];

function DashboardPage() {
  const { user, profile, enrolments, isLoading } = useStudy();
  const queryClient = useQueryClient();
  const [plan, setPlan] = useState([]);
  const planInit = useRef(false);

  const specIds = enrolments.map((e) => e.specification_id);
  const specKey = specIds.join(",");

  const { data, isLoading: dataLoading } = useQuery({
    queryKey: ["dashboard", user?.id, specKey],
    enabled: !!user && enrolments.length > 0,
    queryFn: async () => {
      const [topicPage, progressPage, sessionPage, examPage, planPage] = await Promise.all([
        base44.entities.Topic.filter({ specification_id: { $in: specIds } }, { limit: 400 }),
        base44.entities.TopicProgress.filter({ user_id: user.id }, { limit: 500 }),
        base44.entities.StudySession.filter({ user_id: user.id }, { sort: "-created_date", limit: 200 }),
        base44.entities.ExamEntry.filter({ specification_id: { $in: specIds } }, { limit: 100 }),
        base44.entities.PlanItem.filter({ user_id: user.id, plan_date: todayISO() }, { limit: 20 }),
      ]);

      const topics = asItems(topicPage);
      const progress = asItems(progressPage);
      const sessions = asItems(sessionPage);
      const exams = asItems(examPage);
      const planItems = asItems(planPage);

      const progressByTopic = {};
      progress.forEach((p) => {
        progressByTopic[p.topic_id] = p;
      });

      const statsByEnrolment = {};
      enrolments.forEach((e) => {
        const list = topics.filter((t) => t.specification_id === e.specification_id);
        const studied = list.filter((t) => {
          const p = progressByTopic[t.id];
          return p && p.status && p.status !== "not_started";
        }).length;
        statsByEnrolment[e.id] = {
          total: list.length,
          studied,
          remaining: Math.max(0, list.length - studied),
          percent: progressPercent(studied, list.length),
        };
      });

      const minutes = sessions.reduce((sum, s) => sum + (s.minutes || 0), 0);
      const cards = progress.reduce((sum, p) => sum + (p.cards_reviewed || 0), 0);
      const attempted = progress.reduce((sum, p) => sum + (p.questions_attempted || 0), 0);
      const correct = progress.reduce((sum, p) => sum + (p.questions_correct || 0), 0);
      const studiedTotal = Object.values(statsByEnrolment).reduce((sum, s) => sum + s.studied, 0);

      const week = [];
      for (let i = 6; i >= 0; i -= 1) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        const key = d.toISOString().slice(0, 10);
        week.push({
          date: key,
          label: d.toLocaleDateString("en-GB", { weekday: "narrow", timeZone: "Europe/London" }),
          minutes: sessions.filter((s) => s.session_date === key).reduce((sum, s) => sum + (s.minutes || 0), 0),
        });
      }

      return {
        topics,
        progress,
        exams,
        planItems,
        statsByEnrolment,
        stats: {
          minutes,
          studied: studiedTotal,
          cards,
          attempted,
          accuracy: attempted ? Math.round((correct / attempted) * 100) : null,
          week,
        },
      };
    },
  });

  // The plan belongs to the student: the dashboard shows what they planned in
  // the planner, and never writes tasks on their behalf.
  useEffect(() => {
    if (!data || planInit.current) return;
    planInit.current = true;
    setPlan(data.planItems);
  }, [data]);

  const upcoming = useMemo(() => {
    const list = data?.exams || [];
    const withDate = list.filter((e) => e.exam_date).sort((a, b) => a.exam_date.localeCompare(b.exam_date));
    const without = list.filter((e) => !e.exam_date);
    return [...withDate, ...without].slice(0, 3);
  }, [data]);

  const lastStudied = useMemo(() => {
    if (!data?.topics) return null;
    const withTopic = enrolments.find((e) => e.last_topic_id);
    if (!withTopic) return null;
    const topic = data.topics.find((t) => t.id === withTopic.last_topic_id);
    if (!topic) return null;
    return { enrolment: withTopic, topic };
  }, [enrolments, data]);

  const togglePlan = async (item) => {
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
    }
  };

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  const name = profile?.first_name || (user?.full_name || "").split(" ")[0] || "there";
  const message = MESSAGES[new Date().getDate() % MESSAGES.length];

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center text-slate-500">
        <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
      </div>
    );
  }

  if (!enrolments.length) {
    return (
      <div className="mx-auto max-w-xl py-10">
        <EmptyState
          icon={Target}
          title="Add your first qualification"
          body="Choose your subject, exam board and specification, and your dashboard fills with the right topics and papers."
          actionLabel="Add my subjects"
          actionTo="/my-qualifications"
        />
      </div>
    );
  }

  if (dataLoading) {
    return (
      <div className="flex h-64 items-center justify-center text-slate-500">
        <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
      </div>
    );
  }

  const statsByEnrolment = data?.statsByEnrolment || {};
  const weekBars = data?.stats?.week || [];
  const maxMinutes = Math.max(1, ...weekBars.map((d) => d.minutes));

  const summary = [
    { label: "Revision time", value: `${data?.stats?.minutes || 0}`, unit: "min", icon: Timer },
    { label: "Topics studied", value: data?.stats?.studied || 0, icon: Target },
    { label: "Cards reviewed", value: data?.stats?.cards || 0, icon: Layers },
    { label: "Questions done", value: data?.stats?.attempted || 0, icon: Sparkles },
    { label: "Accuracy", value: data?.stats?.accuracy == null ? "—" : `${data.stats.accuracy}%`, icon: Target },
  ];

  return (
    <div className="space-y-8">
      <section className="grid gap-6 border-b border-border pb-7 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
        <div>
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500">
            {new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "Europe/London" })}
          </p>
          <h1 className="mt-2 font-display text-[clamp(1.75rem,3.2vw,2.35rem)] font-bold leading-[1.05] tracking-[-0.03em] text-ink">
            {greeting}, {name}
          </h1>
          <p className="mt-2 max-w-md text-[0.875rem] leading-relaxed text-slate-600">{message}</p>
        </div>

        <div className="flex divide-x divide-border border border-border bg-card">
          <div className="px-4 py-3">
            <p className="flex items-center gap-1.5 font-display text-[1.25rem] font-semibold leading-none text-ink">
              <Flame className="h-4 w-4 text-deadline" aria-hidden="true" />
              {profile?.streak_count || 0}
            </p>
            <p className="mt-1.5 text-[10px] uppercase tracking-[0.1em] text-slate-500">day streak</p>
          </div>
          <div className="px-4 py-3">
            <p className="font-display text-[1.25rem] font-semibold leading-none text-ink">{profile?.xp || 0}</p>
            <p className="mt-1.5 text-[10px] uppercase tracking-[0.1em] text-slate-500">XP earned</p>
          </div>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-12">
        <section className="space-y-6 lg:col-span-7">
          <div>
            <div className="flex items-baseline justify-between border-b border-border pb-2.5">
              <h2 className="font-display text-[1.0625rem] font-semibold text-ink">Continue revising</h2>
              <Link
                to="/my-qualifications"
                className="text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-500 hover:text-ink"
              >
                All subjects
              </Link>
            </div>

            {lastStudied ? (
              <div className="pt-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-sm bg-primary px-1.5 py-0.5 font-mono text-[9.5px] font-bold uppercase tracking-[0.08em] text-ink">
                    {lastStudied.enrolment.awarding_body}
                    {lastStudied.enrolment.spec_code ? ` ${lastStudied.enrolment.spec_code}` : ""}
                  </span>
                  <span className="text-[11px] text-slate-500">{lastStudied.enrolment.subject_name}</span>
                </div>
                <p className="mt-2.5 font-display text-[1.125rem] font-semibold leading-snug text-ink">{lastStudied.topic.title}</p>
                <p className="mt-1.5 line-clamp-2 text-[0.8125rem] leading-relaxed text-slate-600">{lastStudied.topic.summary}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Button asChild size="sm" className="h-9 rounded-md px-4 font-semibold">
                    <Link to="/topics/$topicId" params={{ topicId: lastStudied.topic.id }}>
                      Resume topic
                      <ArrowRight className="ml-1 h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </Button>
                  <Button asChild size="sm" variant="outline" className="h-9 rounded-md border-border bg-card px-4 text-ink">
                    <Link to="/flashcards" search={{ enrolment: lastStudied.enrolment.id, topic: lastStudied.topic.id }}>
                      Active recall
                    </Link>
                  </Button>
                </div>
              </div>
            ) : (
              <p className="mt-3 border border-dashed border-slate-300 bg-surface p-4 text-[0.8125rem] leading-relaxed text-slate-600">
                Open a subject and start a topic — it will appear here so you can pick up where you left off.
              </p>
            )}
          </div>

          <div>
            <div className="flex items-baseline justify-between border-b border-border pb-2.5">
              <h2 className="font-display text-[1.0625rem] font-semibold text-ink">Your subjects</h2>
              <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-slate-500">{enrolments.length} enrolled</span>
            </div>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {enrolments.map((e) => (
                <SubjectCard key={e.id} enrolment={e} stats={statsByEnrolment[e.id]} />
              ))}
            </div>
          </div>
        </section>

        <section className="space-y-6 lg:col-span-5">
          <div>
            <div className="flex items-baseline justify-between border-b border-border pb-2.5">
              <h2 className="font-display text-[1.0625rem] font-semibold text-ink">Upcoming exams</h2>
              <Link to="/exams" className="text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-500 hover:text-ink">
                Timetable
              </Link>
            </div>
            <div className="mt-3 space-y-2">
              {upcoming.length ? (
                upcoming.map((exam) => <ExamCard key={exam.id} exam={exam} showSubject />)
              ) : (
                <p className="border border-dashed border-slate-300 bg-surface p-4 text-[0.8125rem] leading-relaxed text-slate-600">
                  No exam entries have been recorded for your specifications yet. They appear here once an official timetable
                  entry is added.
                </p>
              )}
            </div>
          </div>

          <div>
            <div className="flex items-baseline justify-between border-b border-border pb-2.5">
              <h2 className="font-display text-[1.0625rem] font-semibold text-ink">Today&apos;s plan</h2>
              <span className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.1em] text-slate-500">
                <Timer className="h-3 w-3" aria-hidden="true" />
                {plan.reduce((s, p) => s + (p.minutes || 0), 0)} min
              </span>
            </div>
            <div className="mt-3">
              <PlanTaskList items={plan} onToggle={togglePlan} emptyMessage="Nothing planned for today. Plan your week whenever you like." />
            </div>
            <Link
              to="/planner"
              className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-500 hover:text-ink"
            >
              Open the planner
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>

      <section className="border-t border-border pt-6">
        <div className="flex items-baseline justify-between">
          <h2 className="font-display text-[1.0625rem] font-semibold text-ink">Progress overview</h2>
          <Link to="/progress" className="text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-500 hover:text-ink">
            Full progress
          </Link>
        </div>

        <dl className="mt-4 grid grid-cols-2 gap-px border border-border bg-border sm:grid-cols-3 lg:grid-cols-5">
          {summary.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.label} className="bg-card px-4 py-3.5">
                <Icon className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                <dd className="mt-2 font-display text-[1.375rem] font-semibold leading-none text-ink">
                  {s.value}
                  {s.unit && <span className="ml-1 text-[11px] font-medium text-slate-500">{s.unit}</span>}
                </dd>
                <dt className="mt-1.5 text-[10.5px] uppercase tracking-[0.08em] text-slate-500">{s.label}</dt>
              </div>
            );
          })}
        </dl>

        <div className="mt-6 grid gap-6 lg:grid-cols-[0.4fr_1fr] lg:items-end">
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500">This week</p>
            <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-slate-600">
              Minutes studied each day. Percentages describe coverage of your specification — never a predicted grade.
            </p>
          </div>
          <div className="flex items-end gap-1.5">
            {weekBars.map((d) => (
              <div key={d.date} className="flex flex-1 flex-col items-center gap-1.5">
                <div className="flex h-16 w-full items-end bg-secondary">
                  <div
                    className="w-full bg-primary"
                    style={{ height: `${Math.round((d.minutes / maxMinutes) * 100)}%` }}
                    title={`${d.minutes} minutes`}
                  />
                </div>
                <span className="font-mono text-[9.5px] uppercase text-slate-500">{d.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}