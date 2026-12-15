import { useState } from "react";
import { CheckCircle2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * The knowledge check at the end of a lesson. Each question is answered one at a
 * time with immediate feedback and an explanation, then the lesson is recorded
 * with the student's score.
 */
export default function LessonCheck({ questions, onComplete }) {
  const [answers, setAnswers] = useState({});
  const [saving, setSaving] = useState(false);

  if (!questions.length) {
    return (
      <div>
        <h2 className="text-base font-semibold text-slate-900">Check what you know</h2>
        <p className="mt-2 text-sm text-slate-600">
          This lesson has no knowledge check yet. Read back through the explanation, then open the flashcards for this topic.
        </p>
        <Button className="mt-4 rounded-full" disabled={saving} onClick={() => { setSaving(true); onComplete(0, 0); }}>
          Mark lesson complete
        </Button>
      </div>
    );
  }

  const answered = Object.keys(answers).length;
  const score = questions.reduce((total, q, i) => (answers[i] === q.answer ? total + 1 : total), 0);

  return (
    <div>
      <h2 className="text-base font-semibold text-slate-900">Check what you know</h2>
      <p className="mt-1 text-[0.8125rem] text-slate-600">
        Answer all {questions.length} questions. You will get feedback straight away.
      </p>

      <ol className="mt-4 space-y-5">
        {questions.map((q, i) => {
          const chosen = answers[i];
          const done = chosen !== undefined;
          const correct = done && chosen === q.answer;
          return (
            <li key={q.prompt} className="rounded-xl border border-slate-200 p-4">
              <p className="text-[0.875rem] font-semibold text-slate-900">
                {i + 1}. {q.prompt}
              </p>
              <div className="mt-3 space-y-2">
                {q.options.map((option) => {
                  const selected = chosen === option;
                  const isAnswer = option === q.answer;
                  let tone = "border-slate-200 bg-white hover:border-slate-300";
                  if (done && isAnswer) tone = "border-emerald-300 bg-emerald-50";
                  else if (done && selected) tone = "border-red-300 bg-red-50";
                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={done}
                      onClick={() => setAnswers((a) => ({ ...a, [i]: option }))}
                      className={"flex w-full items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-[0.8125rem] text-slate-800 transition-colors " + tone}
                    >
                      <span>{option}</span>
                      {/* Named as well as coloured, so the right answer can be
                          found without relying on green against red. */}
                      {done && isAnswer && (
                        <span className="flex shrink-0 items-center gap-1 text-[10.5px] font-semibold uppercase tracking-wide text-emerald-700">
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Correct
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
              {done && (
                <div className="mt-3 flex gap-2">
                  {correct ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                  ) : (
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
                  )}
                  <p className="text-[0.8125rem] leading-relaxed text-slate-700">
                    <span className="font-semibold">{correct ? "Correct. " : "Not quite. "}</span>
                    {q.feedback}
                  </p>
                </div>
              )}
            </li>
          );
        })}
      </ol>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <Button
          className="rounded-full"
          disabled={answered < questions.length || saving}
          onClick={() => {
            setSaving(true);
            onComplete(score, questions.length);
          }}
        >
          Finish lesson
        </Button>
        <span className="text-[0.8125rem] text-slate-500">
          {answered} of {questions.length} answered
        </span>
      </div>
    </div>
  );
}