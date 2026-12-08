import { useMemo, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { FileText, Loader2, Shuffle, Sparkles } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import { useStudy } from "@/hooks/useStudy";
import { asItems } from "@/lib/study";
import { filterBySpecialism } from "@/lib/specialisms";
import { pastPapersFor } from "@/lib/pastPapers";
import { awardXp, logStudy } from "@/lib/session";
import { useActivityTimer } from "@/lib/timer";
import QuestionRunner from "@/components/app/QuestionRunner";
import PaperRunner from "@/components/app/PaperRunner";
import PastPaperList from "@/components/app/PastPaperList";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authed/exam-prep")({
  validateSearch: (search) => ({
    enrolment: search.enrolment || undefined,
    spec: search.spec || undefined,
    paper: search.paper || undefined,
    topic: search.topic || undefined,
  }),
  component: ExamPrepPage,
});

const EXAM_TYPES = [
  { key: "short_answer", label: "Short answer" },
  { key: "explain", label: "Explain" },
  { key: "compare", label: "Compare" },
  { key: "apply", label: "Apply" },
  { key: "analyse", label: "Analyse" },
  { key: "evaluate", label: "Evaluate" },
  { key: "calculation", label: "Calculation" },
  { key: "scenario", label: "Scenario" },
];

const TYPE_KEYS = EXAM_TYPES.map((type) => type.key);
const QUESTION_COUNT = 12;
const MOCK_COUNT = 20;

function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Takes one question from each topic before any topic repeats, so a sitting
 * covers the whole subject rather than drilling whatever happens to be first.
 */
function spreadAcrossTopics(questions, count, salt = 0) {
  const byTopic = new Map();
  shuffle(questions).forEach((question) => {
    const list = byTopic.get(question.topic_id) || [];
    list.push(question);
    byTopic.set(question.topic_id, list);
  });

  const topicKeys = [...byTopic.keys()];
  // Rotating by the salt changes which topic leads each new set, so a reshuffle
  // is not just a new order of the same opening question.
  if (salt && topicKeys.length) {
    topicKeys.push(...topicKeys.splice(0, salt % topicKeys.length));
  }

  const out = [];
  let guard = 0;

  while (out.length < count && guard < 60) {
    let added = false;
    topicKeys.forEach((key) => {
      const list = byTopic.get(key);
      if (list.length && out.length < count) {
        out.push(list.shift());
        added = true;
      }
    });
    if (!added) break;
    guard += 1;
  }

  return out;
}

function normalise(value) {
  return (value || "").toLowerCase().replace(/[^a-z0-9]/g, "");
}

function ExamPrepPage() {
  const search = Route.useSearch();
  const { user } = useAuth();
  const { profile, enrolments } = useStudy();
  const queryClient = useQueryClient();
  const timer = useActivityTimer();

  const [enrolmentId, setEnrolmentId] = useState(search.enrolment || "");
  const [mode, setMode] = useState("questions"); // questions | papers
  const [paper, setPaper] = useState(null);
  const [finished, setFinished] = useState(false);
  const [types, setTypes] = useState([]); // empty means every exam-style type
  const [topicIds, setTopicIds] = useState(search.topic ? [search.topic] : []); // empty means every topic
  const [seed, setSeed] = useState(0);
  const [session, setSession] = useState(null);
  const earned = useRef(0);

  const activeEnrolment =
    enrolments.find((entry) => entry.id === enrolmentId) ||
    (search.spec ? enrolments.find((entry) => entry.specification_id === search.spec) : null) ||
    enrolments[0];
  const specId = activeEnrolment?.specification_id;

  const { data, isLoading } = useQuery({
    queryKey: ["exam-prep", user?.id, specId],
    enabled: !!user && !!specId,
    queryFn: async () => {
      const [questionPage, topicPage, specPage] = await Promise.all([
        base44.entities.Question.filter({ specification_id: specId }, { limit: 300 }),
        base44.entities.Topic.filter({ specification_id: specId }, { sort: "sort_order", limit: 300 }),
        base44.entities.Specification.filter({ id: specId }, { limit: 1 }),
      ]);
      return {
        questions: asItems(questionPage),
        topics: asItems(topicPage),
        specs: asItems(specPage),
      };
    },
  });

  const topics = useMemo(
    () => filterBySpecialism(data?.topics || [], data?.specs || [], enrolments),
    [data, enrolments],
  );

  // Arriving from a paper narrows the pool to that paper's own topics.
  const paperTopicIds = useMemo(() => {
    if (!search.paper) return null;
    const target = normalise(search.paper);
    if (!target) return null;
    const matched = topics.filter((topic) => {
      const name = normalise(topic.component_name);
      return Boolean(name) && (target.includes(name) || name.includes(target));
    });
    return matched.length ? new Set(matched.map((topic) => topic.id)) : null;
  }, [search.paper, topics]);

  const pool = useMemo(() => {
    const visible = new Set(topics.map((topic) => topic.id));
    return (data?.questions || []).filter((question) => {
      if (!visible.has(question.topic_id)) return false;
      if (!TYPE_KEYS.includes(question.type)) return false;
      if (types.length && !types.includes(question.type)) return false;
      if (topicIds.length && !topicIds.includes(question.topic_id)) return false;
      if (paperTopicIds && !paperTopicIds.has(question.topic_id)) return false;
      return true;
    });
  }, [data, topics, types, topicIds, paperTopicIds]);

  const examQuestions = useMemo(() => spreadAcrossTopics(pool, QUESTION_COUNT, seed), [pool, seed]);
  const paperQuestions = useMemo(() => spreadAcrossTopics(pool, MOCK_COUNT, seed), [pool, seed]);
  const papers = useMemo(() => pastPapersFor(activeEnrolment), [activeEnrolment]);
  const totalMarks = examQuestions.reduce((sum, question) => sum + (question.marks || 4), 0);

  const restart = () => {
    setFinished(false);
    setSession(null);
    setPaper(null);
    earned.current = 0;
    timer.reset();
    setSeed((value) => value + 1);
  };

  const finish = async () => {
    setFinished(true);
    if (!user) return;
    const minutes = timer.stop();
    setSession({ minutes, xp: earned.current });
    await logStudy({
      userId: user.id,
      profile,
      enrolment: activeEnrolment,
      topic: null,
      activity: "practice",
      minutes,
    });
    queryClient.invalidateQueries({ queryKey: ["study"] });
  };

  // XP and the streak come from each marked question: 10 when the answer earns
  // at least half the marks, 5 for the attempt.
  const onMarked = async (question, result) => {
    if (!user) return;
    const correct = result.total ? result.awarded * 2 >= result.total : false;
    const award = await awardXp({ userId: user.id, correct });
    if (award) earned.current += award.xp;
  };

  const toggleType = (key) => {
    setTypes((list) => (list.includes(key) ? list.filter((item) => item !== key) : [...list, key]));
    restart();
  };

  const toggleTopic = (id) => {
    setTopicIds((list) => (list.includes(id) ? list.filter((item) => item !== id) : [...list, id]));
    restart();
  };

  if (!enrolments.length) {
    return (
      <div className="rounded-2xl border border-dashed border-border bg-card p-8 text-center">
        <FileText className="mx-auto h-6 w-6 text-slate-400" aria-hidden="true" />
        <p className="mt-2 text-[0.9375rem] font-semibold text-ink">Add a subject first</p>
        <p className="mt-1 text-[0.8125rem] text-slate-600">Exam practice is tied to your specification.</p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-[1.5rem] font-semibold text-ink">Exam preparation</h1>
          <p className="mt-1 max-w-2xl text-[0.875rem] leading-relaxed text-slate-600">
            Exam-style questions marked like a paper, drawn from across your topics — one from each before any topic
            repeats. Choose the types and topics you want to drill, or sit a marked mock.
          </p>
        </div>
        <label className="block">
          <span className="label-meta">Subject</span>
          <select
            value={activeEnrolment?.id || ""}
            onChange={(event) => {
              setEnrolmentId(event.target.value);
              restart();
            }}
            className="mt-1 h-10 w-full min-w-[220px] rounded-lg border border-border bg-card px-3 text-[0.8125rem] text-ink focus:border-slate-500 focus:outline-none"
          >
            {enrolments.map((entry) => (
              <option key={entry.id} value={entry.id}>
                {entry.subject_name} — {entry.awarding_body}
              </option>
            ))}
          </select>
        </label>
      </div>

      {search.paper && (
        <p className="rounded-lg border border-border bg-surface px-4 py-2.5 text-[0.8125rem] leading-relaxed text-slate-700">
          {paperTopicIds ? (
            <>
              Questions are limited to the topics in <strong className="font-semibold text-ink">{search.paper}</strong>.
            </>
          ) : (
            <>
              No topics are mapped to <strong className="font-semibold text-ink">{search.paper}</strong> yet, so this
              uses the whole subject.
            </>
          )}
        </p>
      )}

      <div className="flex gap-1 border-b border-border">
        {[
          { key: "questions", label: "Exam-style questions" },
          { key: "papers", label: "Sample papers" },
        ].map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setMode(tab.key)}
            className={
              "rounded-t-lg px-3.5 py-2.5 text-[0.8125rem] font-semibold transition-colors " +
              (mode === tab.key ? "border-b-2 border-primary text-primary" : "text-slate-500 hover:text-ink")
            }
            aria-current={mode === tab.key ? "page" : undefined}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="flex h-48 items-center justify-center">
          <Loader2 className="h-5 w-5 animate-spin text-slate-400" aria-hidden="true" />
        </div>
      ) : (
        <>
          <div className="rounded-xl border border-border bg-card p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="label-meta">Question types</p>
              <button
                type="button"
                onClick={() => {
                  setTypes([]);
                  setTopicIds([]);
                  restart();
                }}
                className="text-[11px] font-semibold text-slate-500 underline underline-offset-2 hover:text-ink"
              >
                Reset to everything
              </button>
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {EXAM_TYPES.map((type) => {
                const active = !types.length || types.includes(type.key);
                return (
                  <button
                    key={type.key}
                    type="button"
                    onClick={() => toggleType(type.key)}
                    aria-pressed={types.includes(type.key)}
                    className={cn(
                      "rounded-full border px-3 py-1 text-[11.5px] font-semibold transition-colors",
                      active ? "border-ink bg-secondary text-ink" : "border-border text-slate-500 hover:text-ink",
                    )}
                  >
                    {type.label}
                  </button>
                );
              })}
            </div>

            <p className="label-meta mt-4">Topics</p>
            <div className="mt-2 flex max-h-36 flex-wrap gap-x-4 gap-y-1.5 overflow-y-auto">
              {topics.map((topic) => (
                <label key={topic.id} className="flex items-center gap-1.5 text-[0.75rem] text-slate-700">
                  <input
                    type="checkbox"
                    checked={!topicIds.length || topicIds.includes(topic.id)}
                    onChange={() => toggleTopic(topic.id)}
                    className="h-3.5 w-3.5 accent-[hsl(var(--primary))]"
                  />
                  {topic.title}
                </label>
              ))}
            </div>

            <p className="mt-3 text-[11px] text-slate-500">
              {pool.length} question{pool.length === 1 ? "" : "s"} match · a sitting uses up to{" "}
              {mode === "papers" ? MOCK_COUNT : QUESTION_COUNT}
            </p>
          </div>

          {mode === "papers" ? (
            <div className="space-y-4">
              <PastPaperList
                papers={papers}
                onSit={(chosen) => {
                  setPaper(chosen);
                  setFinished(false);
                  setSession(null);
                  earned.current = 0;
                  timer.reset();
                }}
              />
              {paper && (
                <PaperRunner
                  key={paper.url}
                  questions={paperQuestions}
                  paperTitle={`${paper.title} — marked mock`}
                  onMarked={onMarked}
                  onFinished={finish}
                />
              )}
            </div>
          ) : finished ? (
            <div className="rounded-2xl border border-border bg-card p-6 text-center">
              <p className="label-meta">Session complete</p>
              <p className="mt-2 font-display text-3xl font-semibold text-ink">{examQuestions.length} questions</p>
              <p className="mt-1 text-[0.875rem] text-slate-600">Your answers and the marks lost are shown as you go.</p>
              {session && (
                <p className="mt-2 text-[0.8125rem] font-semibold text-ink">
                  +{session.xp} XP · {session.minutes} min recorded
                </p>
              )}
              <Button onClick={restart} className="mt-5 h-10 rounded-full px-5">
                <Sparkles className="mr-1.5 h-4 w-4" aria-hidden="true" />
                New set of questions
              </Button>
            </div>
          ) : (
            <div className="mx-auto max-w-4xl">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-slate-500">
                <span>
                  {examQuestions.length} questions · {totalMarks} marks available
                </span>
                <button
                  type="button"
                  onClick={restart}
                  className="flex items-center gap-1 font-semibold text-slate-600 hover:text-ink"
                >
                  <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                  Shuffle topics
                </button>
              </div>
              <QuestionRunner
                key={seed}
                questions={examQuestions}
                onMarked={onMarked}
                onFinished={finish}
              />
            </div>
          )}
        </>
      )}
    </div>
  );
}