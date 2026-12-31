import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { AlertCircle, ArrowRight, CheckCircle2, Lightbulb, Loader2, NotebookPen, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Pill } from "@/components/app/Badges";
import Notepad from "@/components/app/Notepad";
import { checkMultipleChoice, markAnswer, revealAnswer } from "@/lib/question-fns";
import { cn } from "@/lib/utils";

const TYPE_LABELS = {
  mcq: "Multiple choice",
  short_answer: "Short answer",
  explain: "Explain",
  compare: "Compare",
  apply: "Apply",
  analyse: "Analyse",
  evaluate: "Evaluate",
  calculation: "Calculation",
  scenario: "Scenario",
};

export default function QuestionRunner({ questions, onAnswered, onMarked, onFinished }) {
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState(null);
  const [written, setWritten] = useState("");
  const [mode, setMode] = useState("answer"); // answer | marked | revealed
  const [result, setResult] = useState(null);
  // The model answer, mark scheme points and explanation — delivered by the
  // server only after the student has answered. Null until then.
  const [reveal, setReveal] = useState(null);
  const [checking, setChecking] = useState(false);
  const [marking, setMarking] = useState(false);
  const [markError, setMarkError] = useState("");
  const [showPad, setShowPad] = useState(true);
  // The XP the server awarded for the answer just checked, handed to the page.
  const [checkedAward, setCheckedAward] = useState(null);
  const runCheck = useServerFn(checkMultipleChoice);
  const runMark = useServerFn(markAnswer);
  const runReveal = useServerFn(revealAnswer);

  useEffect(() => {
    setIndex(0);
    setChoice(null);
    setWritten("");
    setMode("answer");
    setResult(null);
    setReveal(null);
    setChecking(false);
    setMarkError("");
  }, [questions]);

  const q = questions[index];

  if (!q) {
    return (
      <div className="rounded-lg border border-dashed border-border bg-card p-8 text-center">
        <Lightbulb className="mx-auto h-6 w-6 text-slate-500" aria-hidden="true" />
        <p className="mt-2 text-[0.9375rem] font-semibold text-ink">No questions here yet</p>
        <p className="mx-auto mt-1 max-w-sm text-[0.8125rem] text-slate-600">
          The question bank for this topic is still being written. Try a topic with published questions.
        </p>
      </div>
    );
  }

  const isMcq = q.type === "mcq" && q.options && q.options.length > 0;
  const correctAnswer = reveal?.answer ?? "";
  const isCorrect = mode !== "answer" && correctAnswer !== "" && q.options?.[choice] === correctAnswer;
  const total = q.marks || 4;
  const passed = result ? result.awarded * 2 >= result.total : false;

  const next = async (correct) => {
    if (onAnswered) await onAnswered(q, correct, checkedAward);
    setChoice(null);
    setWritten("");
    setMode("answer");
    setResult(null);
    setReveal(null);
    setCheckedAward(null);
    setMarkError("");
    if (index + 1 >= questions.length) onFinished && onFinished();
    else setIndex(index + 1);
  };

  // Multiple choice: the browser sends the chosen index, the server decides.
  const check = async () => {
    if (choice == null) return;
    setChecking(true);
    setMarkError("");
    try {
      const marked = await runCheck({ data: { questionId: q.id, choiceIndex: choice } });
      setReveal(marked.reveal);
      setCheckedAward(marked.award || null);
      setMode("revealed");
    } catch (err) {
      setMarkError(err?.message || "That answer could not be checked just now. Please try again.");
    } finally {
      setChecking(false);
    }
  };

  // Written answers are marked against the question's own scheme, server-side.
  const submit = async () => {
    setMarking(true);
    setMarkError("");
    try {
      const marked = await runMark({ data: { questionId: q.id, answer: written.trim() } });
      setResult(marked);
      setReveal(marked.reveal);
      setMode("marked");
      if (onMarked) await onMarked(q, marked);
    } catch (err) {
      setMarkError(err?.message || "That answer could not be marked just now. Compare it with the model answer instead.");
    } finally {
      setMarking(false);
    }
  };

  // The fallback when marking is unavailable: the student compares their own answer.
  const showModel = async () => {
    setMarking(true);
    setMarkError("");
    try {
      const shown = await runReveal({ data: { questionId: q.id } });
      setReveal(shown.reveal);
      setMode("revealed");
    } catch (err) {
      setMarkError(err?.message || "The model answer could not be loaded just now.");
    } finally {
      setMarking(false);
    }
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="label-meta">
          Question {index + 1} of {questions.length}
        </p>
        <div className="flex flex-wrap items-center gap-1.5">
          <Pill className="bg-secondary text-slate-600 ring-border">{TYPE_LABELS[q.type] || q.type}</Pill>
          <Pill className="bg-secondary text-slate-600 ring-border">{q.difficulty}</Pill>
          <Pill className="bg-secondary text-slate-600 ring-border">{total} marks</Pill>
          {q.spec_ref ? <Pill className="bg-secondary text-slate-600 ring-border">{q.spec_ref}</Pill> : null}
          <button
            type="button"
            onClick={() => setShowPad((value) => !value)}
            aria-pressed={showPad}
            className={cn(
              "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1 transition-colors",
              showPad ? "bg-ink text-white ring-ink" : "bg-secondary text-slate-600 ring-border hover:text-ink",
            )}
          >
            <NotebookPen className="h-3 w-3" aria-hidden="true" />
            Notepad
          </button>
        </div>
      </div>

      <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-secondary">
        <div
          className="h-full rounded-full bg-primary transition-all duration-500 ease-out"
          style={{ width: `${Math.round((index / questions.length) * 100)}%` }}
        />
      </div>

      <div
        key={q.id}
        className={cn("mt-3 animate-rise rounded-lg border border-border bg-card p-5 sm:p-6", showPad && "relative xl:pr-[336px]")}
      >
        <p className="label-meta">{q.topic_title}</p>
        <p className="mt-2 whitespace-pre-line text-[1rem] font-medium leading-relaxed text-ink">{q.prompt}</p>

        {isMcq ? (
          <div className="mt-4 space-y-2">
            {q.options.map((opt, i) => {
              const chosen = choice === i;
              const correct = mode !== "answer" && opt === correctAnswer;
              const wrong = mode !== "answer" && chosen && opt !== correctAnswer;
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={mode !== "answer"}
                  onClick={() => setChoice(i)}
                  className={cn(
                    "flex w-full items-start gap-2.5 rounded-md border px-3.5 py-3 text-left text-[0.875rem] transition-colors",
                    correct && "border-mastery/40 bg-mastery/5",
                    wrong && "border-destructive/40 bg-destructive/5",
                    mode === "answer" && chosen && "border-ink bg-secondary",
                    mode === "answer" && !chosen && "border-border bg-card hover:border-slate-400",
                    mode !== "answer" && !correct && !wrong && "border-border bg-card opacity-60",
                  )}
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-slate-300 text-[10px] font-bold text-slate-700">
                    {String.fromCharCode(65 + i)}
                  </span>
                  <span className="text-slate-800">{opt}</span>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="mt-4">
            <label htmlFor={`answer-${q.id}`} className="label-meta">
              Your answer
            </label>
            <Textarea
              id={`answer-${q.id}`}
              value={written}
              onChange={(e) => setWritten(e.target.value)}
              placeholder="Write your full answer. It is marked against what this question actually requires."
              className="mt-1.5 min-h-[130px] text-[0.875rem]"
              disabled={mode !== "answer"}
            />
            <p className="mt-1.5 text-[11px] text-slate-500">
              {written.trim().split(/\s+/).filter(Boolean).length} words · {total} marks available
            </p>
          </div>
        )}

        {mode === "answer" && (
          <>
            {isMcq ? (
              <Button onClick={check} disabled={choice == null || checking} className="mt-4 h-10 px-5">
                {checking && <Loader2 className="mr-1.5 h-4 w-4 animate-spin" aria-hidden="true" />}
                {checking ? "Checking…" : "Check answer"}
              </Button>
            ) : (
              <Button onClick={submit} disabled={marking || !written.trim()} className="mt-4 h-10 px-5">
                {marking && <Loader2 className="mr-1.5 h-4 w-4 animate-spin" aria-hidden="true" />}
                {marking ? "Marking your answer…" : "Mark my answer"}
              </Button>
            )}
            {markError && (
              <div className="mt-3 flex items-start gap-2 rounded-md bg-destructive/10 px-3 py-2 text-[0.8125rem] text-destructive">
                <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <div>
                  {markError}{" "}
                  <button type="button" onClick={showModel} className="font-semibold underline underline-offset-2">
                    Show the model answer
                  </button>
                </div>
              </div>
            )}
          </>
        )}

        {mode === "marked" && result && (
          <div className="mt-4 space-y-4">
            <div className="flex flex-wrap items-center gap-3 rounded-md border border-border bg-surface px-4 py-3">
              <p className="font-display text-2xl font-semibold text-ink">
                {result.awarded}
                <span className="text-slate-500"> / {result.total}</span>
              </p>
              <div className="min-w-0 flex-1">
                <p className={cn("text-[0.8125rem] font-semibold", passed ? "text-mastery" : "text-deadline")}>
                  {passed ? "On track" : "Marks lost"}
                </p>
                <p className="text-[0.8125rem] leading-relaxed text-slate-700">{result.verdict}</p>
              </div>
            </div>

            {result.missed.length > 0 && (
              <div className="rounded-md border border-deadline/40 bg-deadline/5 p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-600">Where marks were lost</p>
                <ul className="mt-2 space-y-1.5">
                  {result.missed.map((m) => (
                    <li key={m} className="flex gap-2 text-[0.8125rem] leading-relaxed text-slate-800">
                      <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-deadline" aria-hidden="true" />
                      {m}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {result.strengths.length > 0 && (
              <div className="rounded-md border border-border p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-600">What you earned</p>
                <ul className="mt-2 space-y-1.5">
                  {result.strengths.map((s) => (
                    <li key={s} className="flex gap-2 text-[0.8125rem] leading-relaxed text-slate-800">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-mastery" aria-hidden="true" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {result.improve && (
              <p className="border-l-2 border-ink pl-3 text-[0.8125rem] leading-relaxed text-slate-700">
                <strong className="font-semibold text-ink">Next time:</strong> {result.improve}
              </p>
            )}

            <ModelAnswer reveal={reveal} />

            <Button onClick={() => next(passed)} className="h-10 px-5">
              Next question
              <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        )}

        {mode === "revealed" && (
          <div className="mt-4 space-y-3">
            {isMcq ? (
              <div className="flex items-center gap-2">
                {isCorrect ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 text-mastery" aria-hidden="true" />
                    <p className="text-[0.8125rem] font-semibold text-ink">Correct</p>
                  </>
                ) : (
                  <>
                    <XCircle className="h-4 w-4 text-destructive" aria-hidden="true" />
                    <p className="text-[0.8125rem] font-semibold text-ink">Not quite — the answer is {correctAnswer}</p>
                  </>
                )}
              </div>
            ) : null}

            <ModelAnswer reveal={reveal} />

            {isMcq ? (
              <Button onClick={() => next(isCorrect)} className="h-10 px-5">
                Next question
              </Button>
            ) : (
              <div className="flex flex-wrap items-center gap-2">
                <Button onClick={() => next(true)} variant="outline" className="h-10 border-mastery/40">
                  I covered these points
                </Button>
                <Button onClick={() => next(false)} variant="outline" className="h-10 border-deadline/50">
                  I missed some points
                </Button>
              </div>
            )}
          </div>
        )}

        {showPad && (
          <div className="mt-4 xl:absolute xl:right-5 xl:top-5 xl:mt-0 xl:w-[300px]">
            <Notepad key={q.id} />
          </div>
        )}
      </div>
    </div>
  );
}

function ModelAnswer({ reveal }) {
  if (!reveal) return null;

  return (
    <div className="rounded-md border border-border bg-surface p-4">
      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-600">Model answer</p>
      <p className="mt-2 whitespace-pre-line text-[0.875rem] leading-relaxed text-slate-800">{reveal.answer}</p>

      {reveal.mark_points && reveal.mark_points.length > 0 && (
        <div className="mt-3">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-600">A strong answer includes</p>
          <ul className="mt-1.5 space-y-1">
            {reveal.mark_points.map((p) => (
              <li key={p} className="flex gap-1.5 text-[0.8125rem] leading-relaxed text-slate-700">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-slate-500" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      )}

      {reveal.explanation && <p className="mt-3 text-[0.8125rem] leading-relaxed text-slate-600">{reveal.explanation}</p>}

      <p className="mt-3 text-[10.5px] text-slate-500">
        Marked against this question&apos;s mark scheme points. It is practice guidance, not an official examiner mark.
      </p>
    </div>
  );
}