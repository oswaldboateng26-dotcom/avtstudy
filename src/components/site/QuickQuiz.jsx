import { useState } from "react";
import { CheckCircle2, RotateCcw, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * A real question, answerable on the homepage — the same retrieval-first idea the
 * platform is built on, so a visitor can feel it before signing up.
 */
const QUESTIONS = [
  {
    stem: "A T Level student is choosing between two revision methods for the same topic. Which is more likely to make the knowledge stick?",
    options: [
      "Re-reading the notes three times",
      "Closing the notes and writing what they remember",
      "Highlighting the specification",
    ],
    answer: 1,
    why: "Retrieving an answer from memory strengthens the memory far more than re-reading it. That is why the platform asks before it tells.",
  },
  {
    stem: "A business pays £2,400 gross pay. Deductions are £601.80. What is net pay?",
    options: ["£1,798.20", "£3,001.80", "£601.80"],
    answer: 0,
    why: "Net pay is gross pay minus deductions: 2,400 − 601.80 = £1,798.20. Net pay is what the employee receives.",
  },
  {
    stem: "Why does a topic carry its specification reference, such as 'AA 5'?",
    options: [
      "It is the platform's own numbering",
      "It shows where the topic sits in the official specification",
      "It is the exam paper number",
    ],
    answer: 1,
    why: "Each topic points at the exact place in your awarding organisation's specification, so you can check any claim against the real document.",
  },
];

export default function QuickQuiz() {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const question = QUESTIONS[index];
  const correct = picked === question.answer;

  const next = () => {
    setPicked(null);
    setIndex((i) => (i + 1) % QUESTIONS.length);
  };

  return (
    <div className="rounded-lg border border-border bg-card p-5 shadow-[0_24px_50px_-40px_rgba(33,31,24,0.5)]">
      <div className="flex items-center justify-between">
        <p className="label-meta">Try a question</p>
        <span className="font-mono text-[11px] text-slate-400">
          {index + 1}/{QUESTIONS.length}
        </span>
      </div>

      <progress aria-label="Questions attempted this round" max={QUESTIONS.length} value={index + Number(picked !== null)} className="my-4 block h-2 w-full accent-current" />
      <p aria-live="polite" className="text-base font-medium leading-snug text-ink">{question.stem}</p>

      <div className="mt-3 space-y-1.5">
        {question.options.map((option, i) => {
          const chosen = picked === i;
          const reveal = picked != null;
          const isAnswer = i === question.answer;
          return (
            <button
              key={option}
              type="button"
              onClick={() => setPicked(i)}
              disabled={reveal}
              className={cn(
                "flex min-h-11 w-full items-center gap-2 rounded-md border px-3 py-2 text-left text-sm transition-colors",
                !reveal && "border-border text-ink hover:border-ink hover:bg-secondary/60",
                reveal && isAnswer && "border-emerald-500/60 bg-emerald-50 text-emerald-900",
                reveal && chosen && !isAnswer && "border-red-400/60 bg-red-50 text-red-800",
                reveal && !chosen && !isAnswer && "border-border text-slate-500",
              )}
            >
              {reveal && isAnswer && <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
              {reveal && chosen && !isAnswer && <XCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
              {option}
            </button>
          );
        })}
      </div>

      {picked != null && (
        <div aria-live="polite" className="mt-3 animate-rise rounded-md bg-surface px-3 py-2.5">
          <p className={cn("text-[11px] font-semibold uppercase tracking-wider", correct ? "text-mastery" : "text-amber-800")}>
            {correct ? "Correct" : "Not quite"}
          </p>
          <p className="mt-1 text-[0.8125rem] leading-relaxed text-slate-700">{question.why}</p>
          <button
            type="button"
            onClick={next}
            className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-ink hover:underline"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            {index === QUESTIONS.length - 1 ? 'Repeat practice' : 'Another question'}
          </button>
        </div>
      )}
    </div>
  );
}