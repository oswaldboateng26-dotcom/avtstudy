import { useEffect, useRef, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { LessonSkeleton, LoadErrorState } from "@/components/app/Skeletons";

import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import { useStudy } from "@/hooks/useStudy";
import { asItems, todayISO } from "@/lib/study";
import { logStudy } from "@/lib/session";
import { useActivityTimer } from "@/lib/timer";
import { findLesson, lessonCompletion, lessonList, nextLesson } from "@/lib/lessons";
import { topicProgressAfterLesson } from "@/lib/topicProgress";
import { getTopic } from "@/lib/lesson-fns";
import { celebrate, celebrateUnit } from "@/lib/celebrate";
import CourseGate from "@/components/app/CourseGate";
import Notes from "@/components/app/Notes";
import LessonVisuals from "@/components/app/LessonVisuals";
import LessonCheck from "@/components/app/LessonCheck";
import LessonPractise from "@/components/app/LessonPractise";
import { Button } from "@/components/ui/button";

function GatedLessonPage() {
  const { topicId, lessonKey } = Route.useParams();
  return (
    <CourseGate topicId={topicId}>
      <LessonPage />
    </CourseGate>
  );
}

export const Route = createFileRoute("/_authed/lesson/$topicId/$lessonKey")({
  component: GatedLessonPage,
});

const STEPS = [
  { key: "understand", label: "Understand" },
  { key: "example", label: "Example" },
  { key: "practise", label: "Practise" },
  { key: "check", label: "Check" },
];

function LessonPage() {
  const { topicId, lessonKey } = Route.useParams();
  const { user } = useAuth();
  const { profile, enrolments } = useStudy();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const timer = useActivityTimer();
  const fetchTopic = useServerFn(getTopic);

  const [step, setStep] = useState("understand");
  const [result, setResult] = useState(null);
  const [unitFinished, setUnitFinished] = useState(false);
  const opened = useRef(false);

  const { data, isLoading } = useQuery({
    queryKey: ["lesson", topicId, lessonKey, user?.id],
    enabled: !!user,
    queryFn: async () => {
      // The topic arrives without the lesson answers; each answer is fetched
      // from the server only once the student has submitted or asked for it.
      const [{ topic }, rowPage, topicPage] = await Promise.all([
        fetchTopic({ data: { topicId } }),
        base44.entities.LessonProgress.filter({ user_id: user.id, topic_id: topicId }, { limit: 100 }),
        base44.entities.TopicProgress.filter({ user_id: user.id, topic_id: topicId }, { limit: 1 }),
      ]);
      return { topic, rows: asItems(rowPage), topicProgress: asItems(topicPage)[0] || null };
    },
  });

  const lesson = data ? findLesson(data.topic, lessonKey) : null;
  const enrolment = data ? enrolments.find((e) => e.specification_id === data.topic.specification_id) : null;
  const following = data ? nextLesson(data.topic, lessonKey) : null;

  // Opening a lesson records that the student has started it, so a half-finished
  // lesson is visible on the topic page and on another device.
  useEffect(() => {
    if (!data || !lesson || opened.current) return;
    opened.current = true;
    // Check the database rather than the cached list: a second visit to the same
    // lesson must reuse its row instead of creating a duplicate.
    const track = async () => {
      const rows = asItems(
        await base44.entities.LessonProgress.filter({ user_id: user.id, topic_id: topicId, lesson_key: lessonKey }, { limit: 5 }),
      );
      const existing = rows.find((r) => r.status === "completed") || rows[0];
      if (existing) {
        await base44.entities.LessonProgress.update(existing.id, { last_opened: new Date().toISOString() });
        return;
      }
      await base44.entities.LessonProgress.create({
        user_id: user.id,
        enrolment_id: enrolment?.id || "",
        specification_id: data.topic.specification_id,
        topic_id: data.topic.id,
        topic_title: data.topic.title,
        lesson_key: lessonKey,
        lesson_title: lesson.title,
        status: "in_progress",
        minutes: 0,
        last_opened: new Date().toISOString(),
      });
    };
    track();
  }, [data, lesson, lessonKey, enrolment, user]);

  const finish = async (score, total) => {
    const minutes = timer.stop();
    const saved = asItems(
      await base44.entities.LessonProgress.filter({ user_id: user.id, topic_id: topicId, lesson_key: lessonKey }, { limit: 5 }),
    );
    const existing = saved.find((r) => r.status === "completed") || saved[0];
    const payload = {
      status: "completed",
      check_score: score,
      check_total: total,
      minutes,
      completed_date: todayISO(),
      last_opened: new Date().toISOString(),
    };
    if (existing?.id) {
      await base44.entities.LessonProgress.update(existing.id, payload);
    } else {
      await base44.entities.LessonProgress.create({
        ...payload,
        user_id: user.id,
        enrolment_id: enrolment?.id || "",
        specification_id: data.topic.specification_id,
        topic_id: data.topic.id,
        topic_title: data.topic.title,
        lesson_key: lessonKey,
        lesson_title: lesson.title,
      });
    }

    await logStudy({
      userId: user.id,
      profile,
      enrolment,
      topic: data.topic,
      activity: "learn",
      minutes,
    });

    // Each knowledge-check question is awarded by the server as it is answered:
    // 10 for a correct option, 5 for the attempt.

    // Completing a lesson is evidence of study, not proof of understanding, so it
    // moves a topic to "learning" at most — practice and flashcards take it further.
    // The lesson's measured time is added to the topic every time, including on a
    // second lesson in the same topic.
    const topicFields = topicProgressAfterLesson(data.topicProgress, minutes);
    if (data.topicProgress) {
      await base44.entities.TopicProgress.update(data.topicProgress.id, topicFields);
    } else {
      await base44.entities.TopicProgress.create({
        user_id: user.id,
        enrolment_id: enrolment?.id || "",
        specification_id: data.topic.specification_id,
        topic_id: data.topic.id,
        topic_title: data.topic.title,
        ...topicFields,
      });
    }

    setResult({ score, total });
    setStep("done");
    queryClient.invalidateQueries();

    // Finishing the last lesson finishes the unit, so that is the one moment the
    // celebration belongs to. Anything earlier gets the small burst.
    const rowsAfter = [
      ...data.rows.filter((r) => r.lesson_key !== lessonKey),
      { lesson_key: lessonKey, status: "completed" },
    ];
    const unit = lessonCompletion(data.topic, rowsAfter);
    const finishedUnit = unit.total > 0 && unit.done === unit.total;
    setUnitFinished(finishedUnit);
    if (finishedUnit) celebrateUnit();
    else celebrate({ particleCount: 40, spread: 60, origin: { y: 0.7 } });
  };

  if (isLoading) {
    return <LessonSkeleton />;
  }

  // Loaded but empty: the "lesson not available" state below covers a missing
  // lesson, so this only catches a request that returned nothing at all.
  if (!data) {
    return (
      <LoadErrorState
        title="We could not open this lesson"
        message="The lesson may have moved, or the connection dropped. Try again, then return to the topic if it keeps happening."
        onRetry={() => window.location.reload()}
      />
    );
  }

  if (!lesson) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <h1 className="text-lg font-semibold text-slate-900">That lesson is not available</h1>
        <p className="mt-1 text-sm text-slate-600">
          It may have been replaced by a newer version of the course content.
        </p>
        <Link
          to="/topics/$topicId"
          params={{ topicId }}
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to {data.topic.title}
        </Link>
      </div>
    );
  }

  const list = lessonList(data.topic);
  const position = list.findIndex((l) => l.key === lessonKey) + 1;
  const stepIndex = STEPS.findIndex((s) => s.key === step);

  return (
    <div className="space-y-4 pb-6">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[0.8125rem]">
        <Link
          to="/topics/$topicId"
          params={{ topicId }}
          className="inline-flex items-center gap-1.5 font-medium text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          {data.topic.title}
        </Link>
        <span className="text-slate-500">
          Lesson {position} of {list.length}
        </span>
      </div>

      <header className="rounded-2xl border border-slate-200 bg-white p-5">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          {data.topic.component_name || "Topic"}
          {data.topic.spec_ref ? ` · ${data.topic.spec_ref}` : ""}
        </p>
        <h1 className="mt-1 text-[clamp(1.3rem,2.4vw,1.6rem)] font-semibold leading-tight text-slate-900">{lesson.title}</h1>
        <p className="mt-1.5 max-w-2xl text-[0.875rem] leading-relaxed text-slate-600">{lesson.objective}</p>
        <p className="mt-2 text-[0.75rem] font-medium text-slate-500">Your time is measured as you work</p>

        <ol className="mt-4 flex flex-wrap gap-1.5" aria-label="Lesson steps">
          {STEPS.map((s, i) => {
            const state = step === "done" || i < stepIndex ? "done" : i === stepIndex ? "current" : "todo";
            return (
              <li key={s.key}>
                <button
                  type="button"
                  onClick={() => setStep(s.key)}
                  className={
                    "rounded-full px-3 py-1.5 text-[0.75rem] font-semibold transition-colors " +
                    (state === "current"
                      ? "bg-primary text-primary-foreground"
                      : state === "done"
                        ? "bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200")
                  }
                  aria-current={state === "current" ? "step" : undefined}
                >
                  {i + 1}. {s.label}
                </button>
              </li>
            );
          })}
        </ol>
      </header>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        {step === "understand" && (
          <div>
            <h2 className="mb-3 text-base font-semibold text-slate-900">What you need to know</h2>
            <Notes>{lesson.understand}</Notes>
            {/* Declared in src/lib/lessonVisuals, so the stored lesson text is untouched. */}
            <LessonVisuals topicRef={data.topic.spec_ref} lessonKey={lessonKey} step="understand" />
          </div>
        )}

        {step === "example" && (
          <div>
            <h2 className="mb-3 text-base font-semibold text-slate-900">Worked example</h2>
            <Notes>{lesson.example}</Notes>
            <LessonVisuals topicRef={data.topic.spec_ref} lessonKey={lessonKey} step="example" />
          </div>
        )}

        {step === "practise" && (
          <LessonPractise topicId={topicId} lessonKey={lessonKey} activities={lesson.practise} />
        )}

        {step === "check" && (
          <LessonCheck
            topicId={topicId}
            lessonKey={lessonKey}
            questions={lesson.check || []}
            onComplete={finish}
          />
        )}

        {step === "done" && (
          <div>
            <div className="flex items-center gap-2 text-emerald-700">
              <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
              <h2 className="text-base font-semibold">Lesson complete</h2>
            </div>
            {result?.total ? (
              <p className="mt-2 text-sm text-slate-700">
                Knowledge check: <strong>{result.score}</strong> of {result.total} correct.{" "}
                {result.score === result.total
                  ? "Secure on this lesson — consolidate it with the flashcards next."
                  : "Review the explanations above, then use the flashcards to firm it up."}
              </p>
            ) : null}

            {unitFinished && (
              <div className="mt-4 rounded-xl border border-gold/50 bg-primary/10 p-4">
                <p className="flex items-center gap-2 text-[0.8125rem] font-semibold text-ink">
                  <CheckCircle2 className="h-4 w-4 text-mastery" aria-hidden="true" />
                  Revision unit complete
                </p>
                <p className="mt-1 text-[11.5px] leading-relaxed text-slate-700">
                  Every lesson in {data.topic.title} is finished. Open Progress to see your unit badges.
                </p>
              </div>
            )}

            {lesson.recap?.length ? (
              <div className="mt-4 rounded-xl bg-slate-50 p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Key takeaways</p>
                <ul className="mt-2 space-y-1.5 text-[0.875rem] text-slate-700">
                  {lesson.recap.map((r) => (
                    <li key={r} className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="mt-5 flex flex-wrap gap-2">
              {following ? (
                <Button
                  className="rounded-full"
                  onClick={() =>
                    navigate({
                      to: "/lesson/$topicId/$lessonKey",
                      params: { topicId, lessonKey: following.key },
                    })
                  }
                >
                  Next lesson: {following.title}
                  <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
                </Button>
              ) : (
                <Button asChild className="rounded-full">
                  <Link to="/topics/$topicId" params={{ topicId }}>
                    Back to the topic
                  </Link>
                </Button>
              )}
              <Button asChild variant="outline" className="rounded-full">
                <Link to="/topics/$topicId" params={{ topicId }}>
                  Flashcards and practice
                </Link>
              </Button>
            </div>
          </div>
        )}
      </section>

      {step !== "check" && step !== "done" && (
        <div className="flex items-center justify-between">
          <Button
            variant="ghost"
            className="rounded-full"
            disabled={stepIndex <= 0}
            onClick={() => setStep(STEPS[Math.max(0, stepIndex - 1)].key)}
          >
            <ArrowLeft className="mr-1.5 h-4 w-4" aria-hidden="true" />
            Back
          </Button>
          <Button
            className="rounded-full"
            onClick={() => setStep(STEPS[Math.min(STEPS.length - 1, stepIndex + 1)].key)}
          >
            {stepIndex === STEPS.length - 2 ? "Check what you know" : "Continue"}
            <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      )}
    </div>
  );
}