import { useEffect, useMemo, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { createFileRoute, Link } from "@tanstack/react-router";
import { AlertTriangle, ArrowLeft, ExternalLink } from "lucide-react";
import { LoadErrorState, TopicSkeleton } from "@/components/app/Skeletons";

import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import { useStudy } from "@/hooks/useStudy";
import { asItems, formatDate, TOPIC_STATUS } from "@/lib/study";
import { logStudy } from "@/lib/session";
import { buildQueue, recordAnswer, recordReview } from "@/lib/practice";
import { getQuestions } from "@/lib/question-fns";
import { getTopic } from "@/lib/lesson-fns";
import { getFlashcards } from "@/lib/card-fns";
import CourseGate from "@/components/app/CourseGate";
import Notes from "@/components/app/Notes";
import LessonPath from "@/components/app/LessonPath";
import FlashcardRunner from "@/components/app/FlashcardRunner";
import QuestionRunner from "@/components/app/QuestionRunner";
import ExamCard from "@/components/app/ExamCard";
import ProgressBar from "@/components/app/ProgressBar";
import { QualificationPill, SpecPill, TopicStatusBadge, VerificationBadge } from "@/components/app/Badges";
import { Button } from "@/components/ui/button";

function GatedTopicPage() {
  const { topicId } = Route.useParams();
  return (
    <CourseGate topicId={topicId}>
      <TopicPage />
    </CourseGate>
  );
}

export const Route = createFileRoute("/_authed/topics/$topicId")({
  component: GatedTopicPage,
});

const TABS = [
  { key: "learn", label: "Learn" },
  { key: "flashcards", label: "Flashcards" },
  { key: "practice", label: "Practice" },
  { key: "exam", label: "Exam preparation" },
  { key: "progress", label: "Progress" },
];

const STATUS_ORDER = ["not_started", "learning", "needs_practice", "confident", "mastered"];

function TopicPage() {
  const { topicId } = Route.useParams();
  const { user } = useAuth();
  const { profile, enrolments } = useStudy();
  const queryClient = useQueryClient();
  const fetchQuestions = useServerFn(getQuestions);
  const fetchTopic = useServerFn(getTopic);
  const fetchCards = useServerFn(getFlashcards);

  const [tab, setTab] = useState("learn");
  const [reviews, setReviews] = useState([]);
  const [progressRow, setProgressRow] = useState(null);

  const { data, isLoading } = useQuery({
    queryKey: ["topic", topicId, user?.id],
    enabled: !!user,
    queryFn: async () => {
      // Delivered without the lesson answers; marking asks the server.
      const { topic } = await fetchTopic({ data: { topicId } });
      const specId = topic.specification_id;
      const [cardResult, questionPage, reviewPage, progressPage, examPage, resourcePage, lessonPage] = await Promise.all([
        // Curriculum cards come from the server, which withholds any that belong
        // to an unpublished topic.
        fetchCards({ data: { specificationIds: [specId], topicId } }).then((result) => result.cards),
        // Delivered by the server without the answer key; marking happens there too.
        fetchQuestions({ data: { topicId, limit: 100 } }).then((result) => result.questions),
        base44.entities.CardReview.filter({ user_id: user.id, topic_id: topicId }, { limit: 200 }),
        base44.entities.TopicProgress.filter({ user_id: user.id, topic_id: topicId }, { limit: 1 }),
        base44.entities.ExamEntry.filter({ specification_id: specId }, { sort: "sort_order", limit: 20 }),
        base44.entities.OfficialResource.filter({ specification_id: specId }, { limit: 20 }),
        base44.entities.LessonProgress.filter({ user_id: user.id, topic_id: topicId }, { limit: 100 }),
      ]);
      return {
        topic,
        cards: cardResult,
        questions: asItems(questionPage),
        reviews: asItems(reviewPage),
        progress: asItems(progressPage)[0] || null,
        exams: asItems(examPage),
        resources: asItems(resourcePage),
        lessonProgress: asItems(lessonPage),
      };
    },
  });

  useEffect(() => {
    if (data) {
      setReviews(data.reviews);
      setProgressRow(data.progress);
    }
  }, [data]);

  const enrolment = useMemo(
    () => (data?.topic ? enrolments.find((e) => e.specification_id === data.topic.specification_id) : null),
    [data, enrolments],
  );

  const queue = useMemo(() => (data ? buildQueue(data.cards, reviews) : []), [data, reviews]);

  const saveStatus = async (status) => {
    const patch = { status, last_studied: new Date().toISOString() };
    if (progressRow?.id) {
      await base44.entities.TopicProgress.update(progressRow.id, patch);
      setProgressRow({ ...progressRow, ...patch });
    } else {
      const created = await base44.entities.TopicProgress.create({
        user_id: user.id,
        enrolment_id: enrolment?.id || "",
        specification_id: data.topic.specification_id,
        topic_id: data.topic.id,
        topic_title: data.topic.title,
        ...patch,
      });
      setProgressRow(created);
    }
    queryClient.invalidateQueries({ queryKey: ["dashboard"] });
  };

  const markStudied = async () => {
    await logStudy({
      userId: user.id,
      profile,
      enrolment,
      topic: data.topic,
      activity: "learn",
      minutes: 0,
      xp: 10,
    });
    if (!progressRow || progressRow.status === "not_started") await saveStatus("learning");
    queryClient.invalidateQueries({ queryKey: ["study"] });
  };

  const onRate = async (card, rating) => {
    const prev = reviews.find((r) => r.flashcard_id === card.id);
    const next = await recordReview({
      userId: user.id,
      card,
      rating,
      prev,
      enrolmentId: enrolment?.id,
      topicId: data.topic.id,
      progress: progressRow,
    });
    setReviews((list) => {
      const without = list.filter((r) => r.flashcard_id !== card.id);
      return [...without, { ...(prev || {}), flashcard_id: card.id, due_date: next.due_date, rating }];
    });
    setProgressRow((p) => ({
      ...(p || { id: null }),
      cards_reviewed: (p?.cards_reviewed || 0) + 1,
      review_due: next.due_date,
      status: p?.status && p.status !== "not_started" ? p.status : "learning",
    }));
  };

  const onAnswer = async (question, correct) => {
    const result = await recordAnswer({
      userId: user.id,
      question,
      correct,
      enrolmentId: enrolment?.id,
      topicId: data.topic.id,
      progress: progressRow,
    });
    setProgressRow((p) => ({
      ...(p || { id: null }),
      questions_attempted: (p?.questions_attempted || 0) + 1,
      questions_correct: (p?.questions_correct || 0) + (correct ? 1 : 0),
      status: result.status,
    }));
    queryClient.invalidateQueries({ queryKey: ["dashboard"] });
  };

  if (isLoading) {
    return <TopicSkeleton />;
  }

  // Loaded, but nothing came back: say so rather than spinning forever.
  if (!data) {
    return (
      <LoadErrorState
        title="We could not open this topic"
        message="The topic may have moved, or the connection dropped. Try again, then return to your subject if it keeps happening."
        onRetry={() => window.location.reload()}
      />
    );
  }

  const { topic, cards, questions, exams, resources } = data;
  const status = progressRow?.status || "not_started";
  const attempted = progressRow?.questions_attempted || 0;
  const correct = progressRow?.questions_correct || 0;
  const accuracy = attempted ? Math.round((correct / attempted) * 100) : null;
  const inProgress = !["published", "verified"].includes(topic.status);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        {enrolment ? (
          <Link
            to="/subjects/$enrolmentId"
            params={{ enrolmentId: enrolment.id }}
            className="inline-flex items-center gap-1.5 text-[0.8125rem] font-medium text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            {enrolment.subject_name}
          </Link>
        ) : (
          <span />
        )}
        <TopicStatusBadge status={status} />
      </div>

      <header className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              {topic.component_name || "Topic"}
              {topic.spec_ref ? ` · ${topic.spec_ref}` : ""}
            </p>
            <h1 className="mt-1 text-[clamp(1.375rem,2.6vw,1.75rem)] font-semibold leading-tight text-slate-900">{topic.title}</h1>
            <p className="mt-1.5 max-w-2xl text-[0.875rem] leading-relaxed text-slate-600">{topic.summary}</p>
            {enrolment && (
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                <QualificationPill type={enrolment.qualification_type} />
                <SpecPill board={enrolment.awarding_body} code={enrolment.spec_code} />
                <VerificationBadge status={topic.status} />
              </div>
            )}
          </div>
          <Button onClick={markStudied} className="h-10 shrink-0 rounded-full px-5">
            Log this study session
          </Button>
        </div>

        <div className="mt-5 flex gap-1 overflow-x-auto border-b border-slate-200 pb-px">
          {TABS.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setTab(t.key)}
              className={
                "shrink-0 rounded-t-lg px-3.5 py-2.5 text-[0.8125rem] font-semibold transition-colors " +
                (tab === t.key
                  ? "border-b-2 border-primary text-primary"
                  : "text-slate-500 hover:text-slate-800")
              }
              aria-current={tab === t.key ? "page" : undefined}
            >
              {t.label}
            </button>
          ))}
        </div>
      </header>

      {inProgress && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3">
          <p className="flex items-center gap-1.5 text-[0.8125rem] font-semibold text-amber-900">
            <AlertTriangle className="h-4 w-4" aria-hidden="true" />
            This unit is not finished
          </p>
          <p className="mt-0.5 text-[11.5px] leading-relaxed text-amber-800">
            The topic structure comes from the official specification, but the revision notes, flashcards and questions for this
            topic are still being written and checked. We show the status rather than presenting unfinished content as complete.
          </p>
        </div>
      )}

      {tab === "learn" && (
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="lg:col-span-12">
            <LessonPath topic={topic} rows={data.lessonProgress} />
          </div>

          <div className="lg:col-span-8">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
              {topic.notes ? (
                <Notes>{topic.notes}</Notes>
              ) : (
                <p className="text-[0.875rem] text-slate-600">
                  Revision notes for this topic are still being written. The specification reference above is where this topic sits
                  in the official document.
                </p>
              )}

              {topic.notes && (
                <p className="mt-5 border-t border-slate-200 pt-4 text-[10.5px] leading-relaxed text-slate-500">
                  These notes are written by the platform and aligned to the specification reference shown. They are not an official
                  awarding organisation publication — always check the specification for the definitive wording.
                </p>
              )}
            </div>
          </div>

          <aside className="space-y-4 lg:col-span-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="label-meta">How well do you know this topic?</p>
              <div className="mt-2 space-y-1.5">
                {STATUS_ORDER.map((s) => {
                  const meta = TOPIC_STATUS[s];
                  const active = status === s;
                  return (
                    <button
                      key={s}
                      type="button"
                      onClick={() => saveStatus(s)}
                      className={
                        "flex w-full items-center gap-2 rounded-lg border px-3 py-2 text-left text-[0.8125rem] transition-colors " +
                        (active ? "border-primary bg-primary/5 font-semibold text-primary" : "border-slate-200 text-slate-700 hover:border-slate-300")
                      }
                      aria-pressed={active}
                    >
                      <span className={"h-1.5 w-1.5 rounded-full " + meta.dot} aria-hidden="true" />
                      {meta.label}
                    </button>
                  );
                })}
              </div>
              <p className="mt-2 text-[10.5px] leading-relaxed text-slate-500">
                Status follows your activity — answering questions moves it automatically.
              </p>
            </div>

            {topic.learning_objectives?.length > 0 && (
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <p className="label-meta">You should be able to</p>
                <ul className="mt-2 space-y-1.5">
                  {topic.learning_objectives.map((o) => (
                    <li key={o} className="flex gap-2 text-[0.8125rem] leading-relaxed text-slate-700">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                      {o}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {topic.key_terms?.length > 0 && (
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <p className="label-meta">Key terminology</p>
                <ul className="mt-2 space-y-1.5">
                  {topic.key_terms.map((k) => (
                    <li key={k} className="text-[0.8125rem] leading-relaxed text-slate-700">
                      {k}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {topic.misconceptions?.length > 0 && (
              <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-4">
                <p className="label-meta text-amber-800">Common misconceptions</p>
                <ul className="mt-2 space-y-1.5">
                  {topic.misconceptions.map((m) => (
                    <li key={m} className="flex gap-2 text-[0.8125rem] leading-relaxed text-amber-900">
                      <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {m}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {topic.exam_tips?.length > 0 && (
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <p className="label-meta">Exam technique</p>
                <ul className="mt-2 space-y-1.5">
                  {topic.exam_tips.map((t) => (
                    <li key={t} className="flex gap-2 text-[0.8125rem] leading-relaxed text-slate-700">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-slate-400" aria-hidden="true" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      )}

      {tab === "flashcards" && (
        <div className="mx-auto max-w-2xl">
          <p className="mb-3 text-[0.8125rem] text-slate-600">
            {queue.length} of {cards.length} cards due for review in this topic.
          </p>
          <FlashcardRunner
            key={topic.id}
            cards={queue}
            onRate={onRate}
            emptyMessage="Every card in this topic is scheduled for a future review. Come back when one is due, or practise questions instead."
          />
          <div className="mt-4 flex justify-center">
            <Button asChild variant="outline" className="rounded-full">
              <Link to="/flashcards" search={{ enrolment: enrolment?.id, topic: topic.id }}>
                Open the full flashcard deck
              </Link>
            </Button>
          </div>
        </div>
      )}

      {tab === "practice" && (
        <div className="mx-auto max-w-2xl">
          <p className="mb-3 text-[0.8125rem] text-slate-600">
            {questions.length} practice questions for this topic. Answers show the key points a strong response should contain.
          </p>
          <QuestionRunner questions={questions} onAnswered={onAnswer} />
        </div>
      )}

      {tab === "exam" && (
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[0.9375rem] font-semibold text-slate-900">Your papers</h2>
              <Link
                to="/exam-prep"
                search={{ enrolment: enrolment?.id, topic: topic.id }}
                className="text-[11.5px] font-semibold text-ink underline underline-offset-2"
              >
                Exam prep
              </Link>
            </div>
            <div className="mt-3 space-y-2">
              {exams.length ? (
                exams.map((exam) => <ExamCard key={exam.id} exam={exam} showSubject={false} />)
              ) : (
                <p className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 text-[0.8125rem] text-slate-600">
                  No papers have been recorded for this specification yet. When an official timetable entry is added, its date and
                  countdown appear here.
                </p>
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <h2 className="text-[0.9375rem] font-semibold text-slate-900">Official resources</h2>
            <p className="mt-1 text-[11.5px] text-slate-500">
              Past papers, mark schemes and examiner reports come from the awarding organisation — never reproduced here.
            </p>
            <ul className="mt-3 space-y-2">
              {resources.length ? (
                resources.map((r) => (
                  <li key={r.id}>
                    <a
                      href={r.url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-start justify-between gap-3 rounded-lg border border-slate-200 px-3 py-2.5 hover:border-slate-300"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-[0.8125rem] font-medium text-slate-900">{r.title}</p>
                        <p className="text-[11px] capitalize text-slate-500">{String(r.kind).replace(/_/g, " ")}</p>
                      </div>
                      <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                    </a>
                  </li>
                ))
              ) : (
                <li className="text-[0.8125rem] text-slate-500">Official links are still being recorded for this specification.</li>
              )}
            </ul>
          </div>
        </div>
      )}

      {tab === "progress" && (
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <h2 className="text-[0.9375rem] font-semibold text-slate-900">Topic progress</h2>
            <div className="mt-4 space-y-4">
              <div>
                <div className="flex items-baseline justify-between">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Question accuracy</p>
                  <p className="text-[0.8125rem] font-semibold text-slate-900">{accuracy == null ? "No attempts yet" : `${accuracy}%`}</p>
                </div>
                <ProgressBar value={accuracy || 0} className="mt-1.5" tone={accuracy >= 70 ? "bg-mastery" : "bg-primary"} />
                <p className="mt-1.5 text-[11.5px] text-slate-500">
                  {correct} correct of {attempted} attempted
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-slate-50 p-3">
                  <p className="font-display text-lg font-semibold text-slate-900">{progressRow?.cards_reviewed || 0}</p>
                  <p className="text-[11px] text-slate-500">Cards reviewed</p>
                </div>
                <div className="rounded-xl bg-slate-50 p-3">
                  <p className="font-display text-lg font-semibold text-slate-900">
                    {progressRow?.last_studied ? formatDate(progressRow.last_studied.slice(0, 10)) : "—"}
                  </p>
                  <p className="text-[11px] text-slate-500">Last studied</p>
                </div>
              </div>

              <div className="rounded-xl bg-slate-50 p-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Next review</p>
                <p className="mt-0.5 text-[0.875rem] font-medium text-slate-900">
                  {progressRow?.review_due ? formatDate(progressRow.review_due) : "Not scheduled yet"}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <h2 className="text-[0.9375rem] font-semibold text-slate-900">Review history</h2>
            {reviews.length ? (
              <ul className="mt-3 divide-y divide-slate-100">
                {reviews.slice(0, 12).map((r) => (
                  <li key={r.id || r.flashcard_id} className="flex items-center justify-between gap-2 py-2">
                    <div className="min-w-0">
                      <p className="truncate text-[0.8125rem] text-slate-700">
                        {(cards.find((c) => c.id === r.flashcard_id) || {}).front || "Card"}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {r.rating ? `Rated ${r.rating}` : "Reviewed"} · next {r.due_date ? formatDate(r.due_date) : "—"}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-[0.8125rem] text-slate-500">No cards reviewed yet for this topic.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}