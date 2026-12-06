import { useEffect, useState } from "react";
import { CheckCircle2, Lightbulb, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Pill } from "@/components/app/Badges";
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

export default function QuestionRunner({ questions, onAnswered, onFinished }) {
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState(null);
  const [written, setWritten] = useState("");
  const [revealed, setRevealed] = useState(false);
  const [selfMarked, setSelfMarked] = useState(null);

  useEffect(() => {
    setIndex(0);
    setChoice(null);
    setWritten("");
    setRevealed(false);
    setSelfMarked(null);
  }, [questions]);

  const q = questions[index];

  if (!q) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
        <Lightbulb className="mx-auto h-6 w-6 text-slate-400" aria-hidden="true" />
        <p className="mt-2 text-[0.9375rem] font-semibold text-slate-900">No questions here yet</p>
        <p className="mx-auto mt-1 max-w-sm text-[0.8125rem] text-slate-600">
          The question bank for this topic is still being written. Try a topic with published questions.
        </p>
      </div>
    );
  }

  const isMcq = q.type === "mcq" && q.options && q.options.length > 0;
  const isCorrect = isMcq && choice != null && q.options[choice] === q.answer;

  const next = (correct) => {
    onAnswered && onAnswered(q, correct);
    setChoice(null);
    setWritten("");
    setRevealed(false);
    setSelfMarked(null);
    if (index + 1 >= questions.length) onFinished && onFinished();
    else setIndex(index + 1);
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          Question {index + 1} of {questions.length}
        </p>
        <div className="flex flex-wrap items-center gap-1.5">
          <Pill className="bg-slate-100 text-slate-600 ring-slate-200">{TYPE_LABELS[q.type] || q.type}</Pill>
          <Pill className="bg-slate-100 text-slate-600 ring-slate-200">{q.difficulty}</Pill>
          {q.marks ? <Pill className="bg-slate-100 text-slate-600 ring-slate-200">{q.marks} marks</Pill> : null}
          {q.spec_ref ? <Pill className="bg-slate-100 text-slate-600 ring-slate-200">{q.spec_ref}</Pill> : null}
          {q.source === "platform_written" ? (
            <Pill className="bg-slate-100 text-slate-600 ring-slate-200">Platform-written</Pill>
          ) : null}
        </div>
      </div>

      <div className="mt-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <p className="label-meta">{q.topic_title}</p>
        <p className="mt-2 whitespace-pre-line text-[1rem] font-medium leading-relaxed text-slate-900">{q.prompt}</p>

        {isMcq ? (
          <div className="mt-4 space-y-2">
            {q.options.map((opt, i) => {
              const chosen = choice === i;
              const correct = revealed && opt === q.answer;
              const wrong = revealed && chosen && opt !== q.answer;
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={revealed}
                  onClick={() => setChoice(i)}
                  className={cn(
                    "flex w-full items-start gap-2.5 rounded-xl border px-3.5 py-3 text-left text-[0.875rem] transition-colors",
                    correct && "border-emerald-300 bg-emerald-50",
                    wrong && "border-red-300 bg-red-50",
                    !revealed && chosen && "border-primary bg-primary/5",
                    !revealed && !chosen && "border-slate-200 bg-white hover:border-slate-300",
                    revealed && !correct && !wrong && "border-slate-200 bg-white opacity-70",
                  )}
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-slate-300 text-[10px] font-bold text-slate-600">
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
              placeholder="Write your answer, then compare it with the model answer."
              className="mt-1.5 min-h-[110px] text-[0.875rem]"
              disabled={revealed}
            />
          </div>
        )}

        {!revealed && (
          <Button
            onClick={() => setRevealed(true)}
            disabled={isMcq && choice == null}
            className="mt-4 h-10 rounded-full px-5"
          >
            {isMcq ? "Check answer" : "Show model answer"}
          </Button>
        )}

        {revealed && (
          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center gap-2">
              {isMcq ? (
                isCorrect ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 text-mastery" aria-hidden="true" />
                    <p className="text-[0.8125rem] font-semibold text-emerald-800">Correct</p>
                  </>
                ) : (
                  <>
                    <XCircle className="h-4 w-4 text-red-600" aria-hidden="true" />
                    <p className="text-[0.8125rem] font-semibold text-red-700">Not quite — the answer is {q.answer}</p>
                  </>
                )
              ) : (
                <p className="text-[0.8125rem] font-semibold text-slate-900">Model answer</p>
              )}
            </div>

            <p className="mt-2 whitespace-pre-line text-[0.875rem] leading-relaxed text-slate-700">{q.answer}</p>

            {q.mark_points && q.mark_points.length > 0 && (
              <div className="mt-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">A strong answer includes</p>
                <ul className="mt-1.5 space-y-1">
                  {q.mark_points.map((p) => (
                    <li key={p} className="flex gap-1.5 text-[0.8125rem] text-slate-700">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-slate-400" aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {q.explanation && (
              <p className="mt-3 text-[0.8125rem] leading-relaxed text-slate-600">{q.explanation}</p>
            )}

            <p className="mt-3 text-[10.5px] text-slate-500">
              This is platform-written guidance, not an official mark scheme or examiner mark.
            </p>

            {isMcq ? (
              <Button onClick={() => next(isCorrect)} className="mt-3 h-10 rounded-full px-5">
                Next question
              </Button>
            ) : (
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <Button onClick={() => next(true)} variant="outline" className="h-10 rounded-full border-emerald-300 text-emerald-800">
                  I covered these points
                </Button>
                <Button onClick={() => next(false)} variant="outline" className="h-10 rounded-full border-amber-300 text-amber-800">
                  I missed some points
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}