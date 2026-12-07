import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { FileText, Loader2, Sparkles } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import { useStudy } from "@/hooks/useStudy";
import { asItems, xpForActivity } from "@/lib/study";
import { filterBySpecialism } from "@/lib/specialisms";
import { pastPapersFor } from "@/lib/pastPapers";
import { logStudy } from "@/lib/session";
import QuestionRunner from "@/components/app/QuestionRunner";
import PaperRunner from "@/components/app/PaperRunner";
import PastPaperList from "@/components/app/PastPaperList";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_authed/exam-prep")({
  validateSearch: (search) => ({
    enrolment: search.enrolment || undefined,
    topic: search.topic || undefined,
  }),
  component: ExamPrepPage,
});

const EXAM_TYPES = ["short_answer", "explain", "compare", "apply", "analyse", "evaluate", "calculation", "scenario"];

function ExamPrepPage() {
  const search = Route.useSearch();
  const { user } = useAuth();
  const { profile, enrolments } = useStudy();

  const [enrolmentId, setEnrolmentId] = useState(search.enrolment || "");
  const [mode, setMode] = useState("questions"); // questions | papers
  const [paper, setPaper] = useState(null);
  const [finished, setFinished] = useState(false);

  const activeEnrolment = enrolments.find((e) => e.id === enrolmentId) || enrolments[0];
  const specId = activeEnrolment?.specification_id;

  const { data, isLoading } = useQuery({
    queryKey: ["exam-prep", user?.id, specId],
    enabled: !!user && !!specId,
    queryFn: async () => {
      const [questionPage, topicPage, specPage] = await Promise.all([
        base44.entities.Question.filter({ specification_id: specId }, { limit: 200 }),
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

  const examQuestions = useMemo(() => {
    const visible = new Set(topics.map((t) => t.id));
    const list = (data?.questions || []).filter(
      (q) => visible.has(q.topic_id) && EXAM_TYPES.includes(q.type),
    );
    const ordered = search.topic
      ? [...list.filter((q) => q.topic_id === search.topic), ...list.filter((q) => q.topic_id !== search.topic)]
      : list;
    return ordered.slice(0, 10);
  }, [data, topics, search.topic]);

  const paperQuestions = useMemo(() => examQuestions.slice(0, 6), [examQuestions]);
  const papers = useMemo(() => pastPapersFor(activeEnrolment), [activeEnrolment]);

  const totalMarks = examQuestions.reduce((sum, q) => sum + (q.marks || 4), 0);

  const finish = async () => {
    setFinished(true);
    if (!user) return;
    await logStudy({
      userId: user.id,
      profile,
      enrolment: activeEnrolment,
      topic: search.topic ? { id: search.topic } : null,
      activity: "practice",
      minutes: 20,
      xp: xpForActivity("practice", examQuestions.length),
    });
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
            Exam-style questions marked like a paper, and the awarding organisation&apos;s own sample papers. You get a
            mark for the whole paper and every point you missed.
          </p>
        </div>
        <label className="block">
          <span className="label-meta">Subject</span>
          <select
            value={activeEnrolment?.id || ""}
            onChange={(e) => {
              setEnrolmentId(e.target.value);
              setPaper(null);
              setFinished(false);
            }}
            className="mt-1 h-10 w-full min-w-[220px] rounded-lg border border-border bg-card px-3 text-[0.8125rem] text-ink focus:border-slate-500 focus:outline-none"
          >
            {enrolments.map((e) => (
              <option key={e.id} value={e.id}>
                {e.subject_name} — {e.awarding_body}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="flex gap-1 border-b border-border">
        {[
          { key: "questions", label: "Exam-style questions" },
          { key: "papers", label: "Sample papers" },
        ].map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setMode(t.key)}
            className={
              "rounded-t-lg px-3.5 py-2.5 text-[0.8125rem] font-semibold transition-colors " +
              (mode === t.key ? "border-b-2 border-primary text-primary" : "text-slate-500 hover:text-ink")
            }
            aria-current={mode === t.key ? "page" : undefined}
          >
            {t.label}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="flex h-48 items-center justify-center">
          <Loader2 className="h-5 w-5 animate-spin text-slate-400" aria-hidden="true" />
        </div>
      ) : mode === "papers" ? (
        <div className="space-y-4">
          <PastPaperList
            papers={papers}
            onSit={(chosen) => {
              setPaper(chosen);
              setFinished(false);
            }}
          />
          {paper && (
            <PaperRunner
              key={paper.url}
              questions={paperQuestions}
              paperTitle={`${paper.title} — marked mock`}
              onFinished={finish}
            />
          )}
        </div>
      ) : finished ? (
        <div className="rounded-2xl border border-border bg-card p-6 text-center">
          <p className="label-meta">Session complete</p>
          <p className="mt-2 font-display text-3xl font-semibold text-ink">{examQuestions.length} questions</p>
          <p className="mt-1 text-[0.875rem] text-slate-600">Your answers and the marks lost are shown as you go.</p>
          <Button onClick={() => setFinished(false)} className="mt-5 h-10 rounded-full px-5">
            <Sparkles className="mr-1.5 h-4 w-4" aria-hidden="true" />
            Practise again
          </Button>
        </div>
      ) : (
        <div className="mx-auto max-w-2xl">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-slate-500">
            <span>
              {examQuestions.length} exam-style questions · {totalMarks} marks available
            </span>
            <span>Written answers are marked against the mark scheme points</span>
          </div>
          <QuestionRunner questions={examQuestions} onFinished={finish} />
        </div>
      )}
    </div>
  );
}