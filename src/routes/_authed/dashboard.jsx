import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useStudy } from "@/hooks/useStudy";
import { addDaysISO, asItems, currentStreak, progressPercent, todayISO } from "@/lib/study";
import { isSpecSelectable } from "@/lib/catalogue";
import { filterBySpecialism } from "@/lib/specialisms";
import { lessonCompletion } from "@/lib/lessons";
import { buildNextSteps } from "@/lib/nextSteps";
import { celebrate, celebrateBig } from "@/lib/celebrate";
import { logStudy, XP_PER_LEVEL } from "@/lib/session";
import { getDashboardTopics } from "@/lib/dashboard-fns";
import PlanTaskList from "@/components/app/PlanTaskList";
import NextUp from "@/components/app/dashboard/NextUp";
import WeekPanel from "@/components/app/dashboard/WeekPanel";
import StudyTools from "@/components/app/dashboard/StudyTools";
import CourseList from "@/components/app/dashboard/CourseList";
import ExamList from "@/components/app/dashboard/ExamList";
import NoCourse from "@/components/app/dashboard/NoCourse";
import { DashboardSkeleton, LoadErrorState } from "@/components/app/Skeletons";

export const Route = createFileRoute("/_authed/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — AVT Study" }] }),
  component: DashboardPage,
});

const sum = (rows, field) => rows.reduce((total, row) => total + (row[field] || 0), 0);

function DashboardPage() {
  const { user, profile, enrolments, isLoading, isError, refetch: refetchStudy } = useStudy();
  const queryClient = useQueryClient();
  const fetchDashboardTopics = useServerFn(getDashboardTopics);

  const specIds = enrolments.map((e) => e.specification_id);
  const queryKey = ["dashboard", user?.id, specIds.join(",")];

  const { data, isLoading: dataLoading, refetch } = useQuery({
    queryKey,
    enabled: !!user && enrolments.length > 0,
    queryFn: async () => {
      const mine = { user_id: user.id };
      const [topics, specs, progress, lessons, recent, minutes, exams, plan] = await Promise.all([
        fetchDashboardTopics({ data: { specificationIds: specIds } }),
        base44.entities.Specification.filter({ id: { $in: specIds } }, { limit: 50 }),
        base44.entities.TopicProgress.filter(mine, { limit: 500 }),
        base44.entities.LessonProgress.filter(mine, { limit: 500 }),
        base44.entities.StudySession.filter({ ...mine, session_date: { $gte: addDaysISO(-6) } }, { limit: 500 }),
        base44.entities.StudySession.aggregate({ query: mine, sum: ["minutes"] }),
        base44.entities.ExamEntry.filter({ specification_id: { $in: specIds } }, { limit: 100 }),
        base44.entities.PlanItem.filter({ ...mine, plan_date: todayISO() }, { limit: 20 }),
      ]);
      return {
        topics,
        specs: asItems(specs),
        progress: asItems(progress),
        lessons: asItems(lessons),
        recent: asItems(recent),
        minutes: minutes.rows[0]?.sum_minutes || 0,
        exams: asItems(exams),
        plan: asItems(plan),
      };
    },
  });

  const setDone = (id, done) =>
    queryClient.setQueryData(queryKey, (old) => ({
      ...old,
      plan: old.plan.map((item) => (item.id === id ? { ...item, done } : item)),
    }));

  const togglePlan = async (item) => {
    const done = !item.done;
    setDone(item.id, done);
    try {
      await base44.entities.PlanItem.update(item.id, { done });
    } catch (error) {
      setDone(item.id, item.done);
      throw error;
    }
    if (!done) return;

    if (data.plan.every((other) => other.id === item.id || other.done)) celebrateBig();
    else celebrate({ particleCount: 50, spread: 62, origin: { y: 0.7 } });

    // Zero minutes, as in the planner: study time only ever comes from the timer
    // on the activity itself, never from a task's planned length.
    await logStudy({
      userId: user.id,
      enrolment: enrolments.find((e) => e.id === item.enrolment_id),
      topic: { id: item.topic_id },
      activity: item.activity,
      minutes: 0,
    });
    queryClient.invalidateQueries({ queryKey: ["study"] });
  };

  if (isLoading || dataLoading) return <DashboardSkeleton />;

  // A failed request must never look like an empty dashboard.
  if (isError || (enrolments.length > 0 && !data)) {
    return (
      <LoadErrorState
        title="We could not load your dashboard"
        message="Your progress and plan are safe. This was a problem reading them just now."
        onRetry={() => (isError ? refetchStudy() : refetch())}
      />
    );
  }

  const name = profile?.first_name || (user?.full_name || "").split(" ")[0] || "there";
  if (!enrolments.length) return <NoCourse name={name} />;

  const { progress, lessons } = data;
  const topics = filterBySpecialism(data.topics, data.specs, enrolments);
  const today = todayISO();

  const courses = enrolments.map((enrolment) => {
    const spec = data.specs.find((s) => s.id === enrolment.specification_id);
    const list = topics.filter((t) => t.specification_id === enrolment.specification_id);
    const completed = list.filter((t) => {
      const { done, total } = lessonCompletion(t, lessons.filter((r) => r.topic_id === t.id));
      return total > 0 && done === total;
    }).length;
    const started = list.filter((t) => progress.some((p) => p.topic_id === t.id && p.status && p.status !== "not_started"));
    return {
      enrolment,
      spec,
      open: isSpecSelectable(spec),
      total: list.length,
      started: started.length,
      completed,
      percent: progressPercent(completed, list.length),
    };
  });

  const openCourses = courses.filter((c) => c.open);
  const openEnrolments = openCourses.map((c) => c.enrolment);
  const openTopics = topics.filter((t) => openEnrolments.some((e) => e.specification_id === t.specification_id));
  const [next, ...later] = buildNextSteps({
    enrolments: openEnrolments,
    topics: openTopics,
    progress,
    lessonRows: lessons,
  });
  const dueTopics = progress.filter(
    (p) => p.review_due && p.review_due <= today && openTopics.some((t) => t.id === p.topic_id),
  ).length;

  const exams = [
    ...data.exams.filter((e) => e.exam_date >= today && e.exam_date).sort((a, b) => a.exam_date.localeCompare(b.exam_date)),
    ...data.exams.filter((e) => !e.exam_date),
  ].slice(0, 4);

  const week = Array.from({ length: 7 }, (_, i) => {
    const date = addDaysISO(i - 6);
    return {
      date,
      name: new Date(`${date}T12:00:00Z`).toLocaleDateString("en-GB", { weekday: "long", timeZone: "UTC" }),
      minutes: Math.round(sum(data.recent.filter((s) => s.session_date === date), "minutes")),
    };
  });

  const attempted = sum(progress, "questions_attempted");
  const isNew = !progress.length && !lessons.length && !data.minutes;
  const xp = profile?.xp || 0;
  const totals = [
    { label: "Study time", value: `${Math.round(data.minutes)} min` },
    { label: "Lessons completed", value: new Set(lessons.filter((l) => l.status === "completed").map((l) => `${l.topic_id}:${l.lesson_key}`)).size },
    { label: "Cards reviewed", value: sum(progress, "cards_reviewed") },
    { label: "Questions correct", value: attempted ? `${sum(progress, "questions_correct")} of ${attempted}` : "None yet" },
    { label: `Level ${Math.floor(xp / XP_PER_LEVEL) + 1}`, value: `${xp} XP` },
  ];

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  return (
    <div className="space-y-8 lg:space-y-10">
      <h1 className="font-display text-[clamp(1.75rem,3.5vw,2.5rem)] font-semibold leading-[1.05] tracking-[-0.04em] text-ink">
        {isNew ? `Welcome, ${name}` : `${greeting}, ${name}`}
      </h1>

      <div className="grid gap-5 md:grid-cols-[1.7fr_1fr]">
        <NextUp step={next} isNew={isNew} hasOpenCourse={openCourses.length > 0} />
        <WeekPanel streak={currentStreak(profile)} goal={profile?.daily_minutes || 30} week={week} />
      </div>

      {openCourses.length > 0 && (
        <StudyTools enrolmentId={(next?.enrolment || openEnrolments[0]).id} dueTopics={dueTopics} />
      )}

      <div className="grid gap-10 md:grid-cols-[1.7fr_1fr] lg:gap-14">
        <div className="min-w-0 space-y-10">
          <CourseList courses={courses} />

          {later.length > 0 && (
            <section aria-labelledby="after-that">
              <h2 id="after-that" className="text-[1.25rem] font-semibold tracking-[-0.02em] text-ink">
                After that
              </h2>
              <ul className="mt-4 border-t border-border">
                {later.map((step) => (
                  <li key={step.key} className="border-b border-border">
                    <Link {...step.link} className="group flex items-center justify-between gap-4 py-4">
                      <span className="min-w-0">
                        <span className="block text-[0.9375rem] font-semibold leading-snug text-ink underline-offset-4 group-hover:underline">
                          {step.topic.title}
                        </span>
                        <span className="mt-1 block text-[0.8125rem] leading-relaxed text-slate-600">
                          {step.action} · {step.reason}
                        </span>
                      </span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <div className="min-w-0 space-y-10">
          <section aria-labelledby="todays-plan">
            <div className="flex items-baseline justify-between gap-3">
              <h2 id="todays-plan" className="text-[1.0625rem] font-semibold text-ink">
                Today&apos;s plan
              </h2>
              <Link to="/planner" className="text-[0.8125rem] font-semibold text-ink underline-offset-4 hover:underline">
                {data.plan.length ? "Open planner" : "Plan my week"}
              </Link>
            </div>
            <div className="mt-3">
              {data.plan.length ? (
                <PlanTaskList items={data.plan} onToggle={togglePlan} />
              ) : (
                <p className="border-t border-border pt-3 text-[0.8125rem] leading-relaxed text-slate-600">
                  Nothing planned for today. Add tasks in the planner and tick them off here.
                </p>
              )}
            </div>
          </section>
          <ExamList exams={exams} />
        </div>
      </div>

      {!isNew && (
        <section aria-labelledby="so-far" className="border-t border-border pt-6">
          <h2 id="so-far" className="text-[1.0625rem] font-semibold text-ink">
            Your record so far
          </h2>
          <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-3 lg:grid-cols-5">
            {totals.map((item) => (
              <div key={item.label} className="flex flex-col-reverse justify-end">
                <dt className="mt-1 text-[0.8125rem] text-slate-600">{item.label}</dt>
                <dd className="text-[1.5rem] font-semibold leading-tight tracking-[-0.03em] text-ink">{item.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}
    </div>
  );
}