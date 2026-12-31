import { useEffect, useMemo, useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Shuffle, Sparkles, Timer } from "lucide-react";
import { PracticeSkeleton } from "@/components/app/Skeletons";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import { useStudy } from "@/hooks/useStudy";
import { asItems, xpForResult } from "@/lib/study";
import { filterBySpecialism } from "@/lib/specialisms";
import { recordAnswer } from "@/lib/practice";
import { getQuestions } from "@/lib/question-fns";
import { logStudy } from "@/lib/session";
import { trackEvent } from "@/lib/trackEvent";
import { useActivityTimer } from "@/lib/timer";
import QuestionRunner from "@/components/app/QuestionRunner";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_authed/practice")({
  validateSearch: (search) => ({
    enrolment: search.enrolment || undefined,
    topic: search.topic || undefined,
  }),
  component: PracticePage,
});

function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function PracticePage() {
  const search = Route.useSearch();
  const { user } = useAuth();
  const { profile, enrolments } = useStudy();
  const queryClient = useQueryClient();
  const timer = useActivityTimer();
  const fetchQuestions = useServerFn(getQuestions);
  const answeredCount = useRef(0);
  const earnedXp = useRef(0);

  const [enrolmentId, setEnrolmentId] = useState(search.enrolment || "");
  const [topicId, setTopicId] = useState(search.topic || "");
  const [mixed, setMixed] = useState(false);
  const [answers, setAnswers] = useState([]);
  const [finished, setFinished] = useState(false);
  const [seed, setSeed] = useState(0);
  const [session, setSession] = useState(null);

  const activeEnrolment = enrolments.find((e) => e.id === enrolmentId) || enrolments[0];
  const specIds = enrolmentId ? [activeEnrolment?.specification_id].filter(Boolean) : enrolments.map((e) => e.specification_id);
  const specKey = specIds.join(",");

  const { data, isLoading } = useQuery({
    queryKey: ["question-bank", user?.id, specKey, topicId, seed],
    enabled: !!user && specIds.length > 0,
    queryFn: async () => {
      const [questionPage, topicPage, specPage] = await Promise.all([
        // Delivered by the server without the answer key; marking happens there too.
        fetchQuestions({
          data: { specificationIds: specIds, topicId: topicId || undefined, limit: 200 },
        }).then((result) => result.questions),
        base44.entities.Topic.filter({ specification_id: { $in: specIds }, status: "published" }, { sort: "sort_order", limit: 300 }),
        base44.entities.Specification.filter({ id: { $in: specIds } }, { limit: 40 }),
      ]);
      return {
        questions: asItems(questionPage),
        topics: asItems(topicPage),
        specs: asItems(specPage),
      };
    },
  });

  useEffect(() => {
    if (search.enrolment) setEnrolmentId(search.enrolment);
    if (search.topic) setTopicId(search.topic);
  }, [search.enrolment, search.topic]);

  const topics = useMemo(
    () => filterBySpecialism(data?.topics || [], data?.specs || [], enrolments),
    [data, enrolments],
  );

  // Practice is quick retrieval only: multiple choice, at most ten a sitting.
  // Written exam-style answers and whole papers live in Exam preparation.
  const questions = useMemo(() => {
    const visible = new Set(topics.map((t) => t.id));
    const list = (data?.questions || []).filter(
      (q) => visible.has(q.topic_id) && q.type === "mcq" && Array.isArray(q.options) && q.options.length > 0,
    );
    const ordered = mixed ? shuffle(list) : list;
    return ordered.slice(0, 10);
  }, [data, mixed, topics]);

  // What to revisit: the topics behind the questions that were answered wrongly.
  // Taken from this sitting's own answers, so nothing is inferred or invented.
  const missedTopics = useMemo(() => {
    const byTopic = new Map();
    answers.forEach((a) => {
      if (a.correct) return;
      const q = questions.find((x) => x.id === a.questionId);
      if (!q?.topic_id) return;
      const entry = byTopic.get(q.topic_id) || { id: q.topic_id, title: q.topic_title || "This topic", count: 0 };
      entry.count += 1;
      byTopic.set(q.topic_id, entry);
    });
    return [...byTopic.values()];
  }, [answers, questions]);

  // One practice session per page load, counted the first time a sitting has
  // questions to show. Practising again on this page is the same visit.
  const sessionCounted = useRef(false);
  useEffect(() => {
    if (sessionCounted.current || isLoading || finished || questions.length === 0) return;
    sessionCounted.current = true;
    trackEvent("practice_session_started", {
      subject: activeEnrolment?.subject_name || null,
      mixed,
    });
  }, [isLoading, finished, questions.length, mixed, activeEnrolment]);

  const reset = () => {
    setAnswers([]);
    setFinished(false);
    setSession(null);
    answeredCount.current = 0;
    earnedXp.current = 0;
    timer.reset();
    setSeed((s) => s + 1);
  };

  // The minutes recorded are the time actually spent on this screen. XP and the
  // streak come from the answers themselves — each correct answer 10, each
  // attempt 5 — never from logging the session.
  const finishSession = async () => {
    setFinished(true);
    if (!user) return;
    const minutes = timer.stop();
    setSession({ minutes, xp: earnedXp.current });
    await logStudy({
      userId: user.id,
      profile,
      enrolment: activeEnrolment,
      topic: topicId ? { id: topicId } : null,
      activity: "practice",
      minutes,
    });
    queryClient.invalidateQueries({ queryKey: ["study"] });
  };

  const onAnswered = async (question, correct, award) => {
    answeredCount.current += 1;
    setAnswers((a) => [...a, { questionId: question.id, correct }]);
    // The award comes back with the server's own mark, so it cannot be chosen here.
    if (award) earnedXp.current += award.xp;
    const progressPage = await base44.entities.TopicProgress.filter(
      { user_id: user.id, topic_id: question.topic_id },
      { limit: 1 },
    );
    const existing = asItems(progressPage)[0] || null;
    await recordAnswer({
      userId: user.id,
      question,
      correct,
      enrolmentId: activeEnrolment?.id,
      topicId: question.topic_id,
      progress: existing,
    });
  };

  if (!enrolments.length) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
        <Sparkles className="mx-auto h-6 w-6 text-slate-400" aria-hidden="true" />
        <p className="mt-2 text-[0.9375rem] font-semibold text-slate-900">Add a subject first</p>
        <p className="mt-1 text-[0.8125rem] text-slate-600">Practice questions are tied to your specifications.</p>
      </div>
    );
  }

  const correctCount = answers.filter((a) => a.correct).length;
  const liveXp = answers.reduce((sum, a) => sum + xpForResult(a.correct), 0);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-[1.5rem] font-semibold text-slate-900">Practice</h1>
        <p className="mt-1 max-w-2xl text-[0.875rem] leading-relaxed text-slate-600">
          Ten quick multiple-choice questions a session, with feedback on every answer. Written exam-style answers and
          full marked papers live in{" "}
          <Link to="/exam-prep" className="font-semibold text-ink underline underline-offset-2">
            Exam preparation
          </Link>
          .
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <label className="block">
          <span className="label-meta">Subject</span>
          <select
            value={activeEnrolment?.id || ""}
            onChange={(e) => {
              setEnrolmentId(e.target.value);
              setTopicId("");
              reset();
            }}
            className="mt-1 h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-[0.875rem] focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          >
            {enrolments.map((e) => (
              <option key={e.id} value={e.id}>
                {e.subject_name} — {e.awarding_body}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="label-meta">Topic</span>
          <select
            value={topicId}
            onChange={(e) => {
              setTopicId(e.target.value);
              reset();
            }}
            className="mt-1 h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-[0.875rem] focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          >
            <option value="">All topics</option>
            {topics.map((t) => (
              <option key={t.id} value={t.id}>
                {t.title}
              </option>
            ))}
          </select>
        </label>

        <div className="flex items-end gap-2">
          <Button
            type="button"
            variant={mixed ? "default" : "outline"}
            onClick={() => {
              setMixed((m) => !m);
              setSeed((s) => s + 1);
            }}
            className="h-11 flex-1 rounded-lg"
          >
            <Shuffle className="mr-1.5 h-4 w-4" aria-hidden="true" />
            {mixed ? "Mixed" : "In order"}
          </Button>
        </div>
      </div>

      {isLoading ? (
        <PracticeSkeleton />
      ) : finished ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center">
          <p className="label-meta">Session complete</p>
          <p className="mt-2 font-display text-3xl font-semibold text-slate-900">
            {correctCount} / {answers.length}
          </p>
          <p className="mt-1 text-[0.875rem] text-slate-600">
            {answers.length ? `${Math.round((correctCount / answers.length) * 100)}% correct in this session` : "No answers recorded"}
          </p>
          {session && (
            <p className="mt-2 text-[0.8125rem] font-semibold text-ink">
              +{session.xp} XP · {session.minutes} min recorded
            </p>
          )}
          {answers.length > 0 && missedTopics.length === 0 && (
            <p className="mx-auto mt-4 max-w-md rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-[0.8125rem] font-medium text-emerald-900">
              Every question correct in this sitting. Try a topic you have not attempted yet.
            </p>
          )}
          {missedTopics.length > 0 && (
            <div className="mx-auto mt-4 max-w-md rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-left">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-amber-800">Worth revisiting</p>
              <ul className="mt-1.5 space-y-1">
                {missedTopics.map((t) => (
                  <li key={t.id} className="flex items-baseline justify-between gap-2 text-[0.8125rem]">
                    <Link
                      to="/topics/$topicId"
                      params={{ topicId: t.id }}
                      className="font-medium text-slate-800 underline underline-offset-2"
                    >
                      {t.title}
                    </Link>
                    <span className="shrink-0 text-[11px] text-amber-800">{t.count} missed</span>
                  </li>
                ))}
              </ul>
              <p className="mt-1.5 text-[11px] leading-relaxed text-amber-800">
                Retrieving these again is what moves them forward.
              </p>
            </div>
          )}
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <Button onClick={reset} className="h-10 rounded-full px-5">
              Practise again
            </Button>
          </div>
          <p className="mt-4 text-[11px] text-slate-500">
            Accuracy here reflects your answers to platform-written questions — not an exam grade.
          </p>
        </div>
      ) : (
        <div className="mx-auto max-w-4xl">
          <div className="mb-3 flex items-center justify-between text-[11.5px] text-slate-500">
            <span>{questions.length} questions available</span>
            <span className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <Timer className="h-3.5 w-3.5" aria-hidden="true" />
                {answers.length} answered
              </span>
              <span className="font-semibold text-ink">+{liveXp} XP</span>
            </span>
          </div>
          <QuestionRunner questions={questions} onAnswered={onAnswered} onFinished={finishSession} />
        </div>
      )}
    </div>
  );
}