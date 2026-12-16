import { useEffect, useMemo, useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, Layers, Sparkles, Target, Timer } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useStudy } from "@/hooks/useStudy";
import { useAuth } from "@/lib/AuthContext";
import { motion } from "framer-motion";
import { asItems, currentStreak, progressPercent, todayISO } from "@/lib/study";
import { celebrate, celebrateBig } from "@/lib/celebrate";
import LiveDiagramStrip from "@/components/site/LiveDiagrams";
import { ACTIVITY_HREF, buildPlan } from "@/lib/plan";
import { logStudy } from "@/lib/session";
import { getDashboardTopics } from "@/lib/dashboard-fns";
import ExamCard from "@/components/app/ExamCard";
import SubjectCard from "@/components/app/SubjectCard";
import PlanTaskList from "@/components/app/PlanTaskList";
import EmptyState from "@/components/app/EmptyState";
import HeroStats from "@/components/app/dashboard/HeroStats";
import { DashboardSkeleton, LoadErrorState } from "@/components/app/Skeletons";
import FestivePals from "@/components/christmas/FestivePals";
import FrostWord from "@/components/christmas/FrostWord";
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

// December only, and about the work rather than the decorations.
const FESTIVE_MESSAGES = [
  "A short session today, then put the books down.",
  "One topic finished is a better present than a perfect plan.",
  "Ten quiet minutes still count over the holidays.",
  "Keep the streak ticking — it is easier than restarting it.",
];

function DashboardPage() {
  const { user, profile, enrolments, isLoading } = useStudy();
  const queryClient = useQueryClient();
  const fetchDashboardTopics = useServerFn(getDashboardTopics);
  const [plan, setPlan] = useState([]);
  const planInit = useRef(false);

  const specIds = enrolments.map((e) => e.specification_id);
  const specKey = specIds.join(",");

  const { data, isLoading: dataLoading, isError: dataError, refetch: refetchDashboard } = useQuery({
    queryKey: ["dashboard", user?.id, specKey],
    enabled: !!user && enrolments.length > 0,
    queryFn: async () => {
      // Topics arrive projected to the six fields this page reads: the lesson
      // bodies and notes on each record are ~95% of its weight and are never
      // touched here. Filter, limit and order are unchanged.
      const [topics, progressPage, sessionPage, examPage, planPage] = await Promise.all([
        fetchDashboardTopics({ data: { specificationIds: specIds } }),
        base44.entities.TopicProgress.filter({ user_id: user.id }, { limit: 500 }),
        base44.entities.StudySession.filter({ user_id: user.id }, { sort: "-created_date", limit: 200 }),
        base44.entities.ExamEntry.filter({ specification_id: { $in: specIds } }, { limit: 100 }),
        base44.entities.PlanItem.filter({ user_id: user.id, plan_date: todayISO() }, { limit: 20 }),
      ]);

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

  // "Start with" — the first things to do, drawn from this student's own
  // specifications and progress: overdue reviews, weak topics, then new material.
  const starters = useMemo(() => {
    if (!data?.topics?.length) return [];
    let built = [];
    try {
      built = buildPlan({
        enrolments,
        topics: data.topics,
        progress: data.progress || [],
        dailyMinutes: profile?.daily_minutes || 30,
      }).filter((s) => s && s.topic_id && ACTIVITY_HREF[s.activity]);
    } catch {
      built = [];
    }
    if (built.length) return built.slice(0, 3);

    // Never leave the student without a way in: fall back to the first topic of
    // each of their courses.
    const seen = new Set();
    return data.topics
      .filter((t) => {
        if (seen.has(t.specification_id)) return false;
        seen.add(t.specification_id);
        return true;
      })
      .slice(0, 3)
      .map((t) => {
        const enrolment = enrolments.find((e) => e.specification_id === t.specification_id);
        return {
          topic_id: t.id,
          enrolment_id: enrolment?.id || "",
          subject_name: enrolment?.subject_name || t.component_name || "Your course",
          topic_title: t.title,
          activity: "learn",
          reason: "Start this topic",
          minutes: 15,
        };
      });
  }, [data, enrolments, profile?.daily_minutes]);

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
      });
      queryClient.invalidateQueries({ queryKey: ["study"] });
      celebrate({ particleCount: 50, spread: 62, origin: { y: 0.7 } });
    }
  };

  // Every ticked task gets a small burst; finishing the whole plan gets the big one.
  const planComplete = plan.length > 0 && plan.every((item) => item.done);
  const celebrated = useRef(false);
  useEffect(() => {
    if (!planComplete || celebrated.current) return;
    celebrated.current = true;
    celebrateBig();
  }, [planComplete]);

  const hour = new Date().getHours();
  const festive = new Date().getMonth() === 11;
  const greeting = festive ? "Happy Christmas" : hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  const name = profile?.first_name || (user?.full_name || "").split(" ")[0] || "there";
  const message = festive
    ? FESTIVE_MESSAGES[new Date().getDate() % FESTIVE_MESSAGES.length]
    : MESSAGES[new Date().getDate() % MESSAGES.length];

  if (isLoading) {
    return <DashboardSkeleton />;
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
    return <DashboardSkeleton />;
  }

  // A failed request must never look like an empty dashboard.
  if (dataError || !data) {
    return (
      <LoadErrorState
        title="We could not load your dashboard"
        message="Your progress and plan are safe. This was a problem reading them just now."
        onRetry={() => refetchDashboard()}
      />
    );
  }

  const statsByEnrolment = data?.statsByEnrolment || {};
  const weekBars = data?.stats?.week || [];
  const maxMinutes = Math.max(1, ...weekBars.map((d) => d.minutes));
  const streak = currentStreak(profile);

  return (
    <div className="flex flex-col gap-6">
      <section className="order-1 overflow-hidden rounded-2xl border border-slate-200">
        <div className="relative overflow-hidden bg-slate-900 px-6 py-7 sm:px-8">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-primary" aria-hidden="true" />
          {/*
            * The same two drifting glows, drawn as radial gradients instead of a
            * 64px blur filter. A blurred layer has to be re-rasterised as it
            * moves; a gradient is simply painted, so the drift costs nothing on
            * a low-powered phone and the panel looks the same.
            */}
          <div
            className="pointer-events-none absolute -right-16 -top-24 h-56 w-56 animate-drift rounded-full bg-[radial-gradient(circle,hsl(var(--primary)/0.22),transparent_70%)]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 left-1/3 h-44 w-44 animate-float rounded-full bg-[radial-gradient(circle,hsl(var(--primary)/0.12),transparent_70%)]"
            aria-hidden="true"
          />
          <div className="relative flex flex-wrap items-start justify-between gap-4">
            <div className="animate-rise">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                {new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "Europe/London" })}
              </p>
              <h1 className="mt-1 font-display text-[clamp(1.75rem,3.5vw,2.5rem)] font-semibold leading-tight text-white">
                {greeting}, {name}
              </h1>
              <p className="mt-1.5 max-w-md text-[0.875rem] text-slate-300">{message}</p>
              {/*
                * The frosted accent bar, moved here from the homepage hero. It sits
                * on the dark greeting panel because the slab is white and only reads
                * against a dark surface, and it wraps no text, so it cannot cover any.
                */}
              <span className="mt-3 block" aria-hidden="true">
                <FrostWord className="w-16 sm:w-20" />
              </span>
            </div>
            <Link
              to="/progress"
              aria-label="Open your full progress: XP, level, streak and study time"
              className="block rounded-2xl transition-transform hover:-translate-y-0.5"
            >
              <HeroStats
                xp={profile?.xp || 0}
                streak={streak}
                minutesToday={weekBars[weekBars.length - 1]?.minutes || 0}
                goal={profile?.daily_minutes || 30}
                week={weekBars}
              />
            </Link>
          </div>
        </div>
      </section>

      {/* Decoration: moved to the end on a phone so the study actions come first.
          Deferred as well, so the dozen animations inside it do no work while it
          is below the fold. */}
      <section className="defer-render order-5 lg:order-2">
        <LiveDiagramStrip variant="student" />
      </section>

      {starters.length > 0 && (
        <section className="order-2 rounded-lg border border-border bg-card p-5 lg:order-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-[1.0625rem] font-semibold text-ink">Start with</h2>
            <span className="text-[11px] font-medium text-slate-600">
              Chosen from your specifications and your progress so far
            </span>
          </div>
          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            {starters.map((s, i) => (
              <Link
                key={s.topic_id + s.activity}
                {...ACTIVITY_HREF[s.activity](s.enrolment_id, s.topic_id)}
                style={{ animationDelay: `${i * 80}ms` }}
                className="group animate-rise rounded-md border border-border bg-surface/70 p-3 transition-all hover:-translate-y-0.5 hover:border-ink hover:shadow-[0_16px_40px_-28px_rgba(33,31,24,0.35)]"
              >
                <p className="label-meta">{s.subject_name}</p>
                <p className="mt-1 text-[0.8125rem] font-semibold leading-snug text-ink">{s.topic_title}</p>
                <p className="mt-1 text-[11px] leading-relaxed text-slate-600">
                  {s.reason} · {s.minutes} min
                </p>
                <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-ink">
                  Start
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/*
        * On a phone the four cards stack in the order a student needs them —
        * continue, today's plan, exams, subjects. `contents` removes the two
        * column wrappers from the mobile flow only, and `lg:block` puts them
        * back from lg up, so the desktop two-column layout is unchanged.
        */}
      <div className="order-3 grid gap-5 lg:order-4 lg:grid-cols-12">
        <section className="contents lg:block lg:col-span-7 lg:space-y-5">
          <div className="order-1 rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-[1.0625rem] font-semibold text-slate-900">Continue revising</h2>
              <Link to="/my-qualifications" className="text-[11.5px] font-semibold text-primary hover:underline">
                All subjects
              </Link>
            </div>

            {lastStudied ? (
              <div className="mt-4">
                <div className="flex items-center gap-1.5">
                  <span className="rounded-md bg-primary/10 px-1.5 py-0.5 text-[10px] font-semibold text-primary">
                    {lastStudied.enrolment.awarding_body}
                    {lastStudied.enrolment.spec_code ? ` ${lastStudied.enrolment.spec_code}` : ""}
                  </span>
                  <span className="text-[11px] text-slate-500">{lastStudied.enrolment.subject_name}</span>
                </div>
                <p className="mt-2 text-[1.0625rem] font-semibold text-slate-900">{lastStudied.topic.title}</p>
                <p className="mt-1 line-clamp-2 text-[0.8125rem] leading-relaxed text-slate-600">{lastStudied.topic.summary}</p>
                {/* Stacked and full-width on a phone, so the two main actions are
                    easy to hit and never sit cramped side by side. */}
                <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:gap-2">
                  <Button asChild className="h-11 w-full rounded-full px-5 text-[0.875rem] font-semibold sm:h-9 sm:w-auto sm:text-[0.8125rem]">
                    <Link to="/topics/$topicId" params={{ topicId: lastStudied.topic.id }}>
                      Resume topic
                      <ArrowRight className="ml-1 h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="h-11 w-full rounded-full px-5 text-[0.875rem] font-semibold sm:h-9 sm:w-auto sm:text-[0.8125rem]">
                    <Link to="/flashcards" search={{ enrolment: lastStudied.enrolment.id, topic: lastStudied.topic.id }}>
                      Active recall
                    </Link>
                  </Button>
                </div>
              </div>
            ) : (
              <p className="mt-4 rounded-xl bg-slate-50 p-4 text-[0.8125rem] text-slate-600">
                Open a subject and start a topic — it will appear here so you can pick up where you left off.
              </p>
            )}
          </div>

          <div className="order-4">
            <h2 className="text-[1.0625rem] font-semibold text-slate-900">Your subjects</h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {enrolments.map((e) => (
                <SubjectCard key={e.id} enrolment={e} stats={statsByEnrolment[e.id]} />
              ))}
            </div>
          </div>
        </section>

        <section className="contents lg:block lg:col-span-5 lg:space-y-5">
          <div className="order-3 rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-[1.0625rem] font-semibold text-slate-900">Upcoming exams</h2>
              <Link to="/exams" className="text-[11.5px] font-semibold text-primary hover:underline">
                Timetable
              </Link>
            </div>
            <div className="mt-3 space-y-2">
              {upcoming.length ? (
                upcoming.map((exam) => <ExamCard key={exam.id} exam={exam} showSubject />)
              ) : (
                <p className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 text-[0.8125rem] text-slate-600">
                  No exam entries have been recorded for your specifications yet. They appear here once an official timetable
                  entry is added.
                </p>
              )}
            </div>
          </div>

          <div className="order-2 rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-[1.0625rem] font-semibold text-slate-900">Today&apos;s plan</h2>
              <span className="flex items-center gap-1 text-[11px] font-medium text-slate-500">
                <Timer className="h-3.5 w-3.5" aria-hidden="true" />
                {plan.reduce((s, p) => s + (p.minutes || 0), 0)} min
              </span>
            </div>
            <div className="mt-3">
              <PlanTaskList items={plan} onToggle={togglePlan} emptyMessage="Nothing planned for today. Plan your week whenever you like." />
            </div>
            <Link to="/planner" className="mt-3 inline-block text-[11.5px] font-semibold text-primary hover:underline">
              Open the planner
            </Link>
          </div>
        </section>
      </div>

      <section className="order-4 rounded-2xl border border-slate-200 bg-white p-5 lg:order-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            <h2 className="text-[1.0625rem] font-semibold text-slate-900">Progress overview</h2>
            <FestivePals className="hidden sm:flex" />
          </div>
          <Link to="/progress" className="text-[11.5px] font-semibold text-primary hover:underline">
            Full progress
          </Link>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {[
            { label: "Revision time", value: `${data?.stats?.minutes || 0} min`, icon: Timer },
            { label: "Topics studied", value: data?.stats?.studied || 0, icon: Target },
            { label: "Cards reviewed", value: data?.stats?.cards || 0, icon: Layers },
            { label: "Questions done", value: data?.stats?.attempted || 0, icon: Sparkles },
            { label: "Accuracy", value: data?.stats?.accuracy == null ? "—" : `${data.stats.accuracy}%`, icon: Target },
          ].map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={s.label}
                style={{ animationDelay: `${i * 60}ms` }}
                className="animate-rise rounded-xl border border-slate-200 bg-slate-50/60 p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-ink hover:shadow-[0_16px_40px_-30px_rgba(33,31,24,0.45)]"
              >
                <Icon className="h-4 w-4 text-slate-400" aria-hidden="true" />
                <p className="mt-2 font-display text-xl font-semibold text-slate-900">{s.value}</p>
                <p className="text-[12px] text-slate-600">{s.label}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-5">
          <p className="label-meta">This week</p>
          {/* One accessible summary for the whole week, so the chart is not read
              out bar by bar and its meaning does not depend on seeing colour. */}
          <div
            className="mt-2 flex items-end gap-2"
            role="img"
            aria-label={`Study minutes this week: ${weekBars.map((d) => `${d.label} ${d.minutes}`).join(", ")}`}
          >
            {weekBars.map((d) => (
              <div key={d.date} className="flex flex-1 flex-col items-center gap-1">
                <div className="flex h-16 w-full items-end overflow-hidden rounded-md bg-slate-100">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${Math.round((d.minutes / maxMinutes) * 100)}%` }}
                    transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full rounded-t-md bg-gradient-to-t from-primary/50 via-primary/80 to-primary"
                    title={`${d.minutes} minutes`}
                  />
                </div>
                <span className="text-[12px] text-slate-600">{d.label}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-4 text-[11px] text-slate-500">
          Progress percentages describe how much of the specification you have studied. They are not a predicted grade.
        </p>
      </section>
    </div>
  );
}