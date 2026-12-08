import { useState } from "react";
import { CheckCircle2, RotateCcw, XCircle } from "lucide-react";
import QuestionRunner from "@/components/app/QuestionRunner";
import { Button } from "@/components/ui/button";

/**
 * Runs a set of exam-style questions as one paper and keeps a running total, so
 * the student ends with a mark for the whole paper and a list of what cost them
 * marks — the same thing a real paper gives back, minus the waiting.
 */
export default function PaperRunner({ questions, paperTitle, onMarked: onMarkedProp, onFinished }) {
  const [results, setResults] = useState([]);
  const [done, setDone] = useState(false);

  const handleMarked = async (question, result) => {
    setResults((list) => [...list, { id: question.id, prompt: question.prompt, ...result }]);
    if (onMarkedProp) await onMarkedProp(question, result);
  };

  const finish = () => {
    setDone(true);
    onFinished && onFinished();
  };

  const awarded = results.reduce((sum, r) => sum + (r.awarded || 0), 0);
  const total = results.reduce((sum, r) => sum + (r.total || 0), 0);
  const percent = total ? Math.round((awarded / total) * 100) : 0;
  const missed = results.flatMap((r) => (r.missed || []).map((m) => ({ prompt: r.prompt, text: m })));

  if (done) {
    return (
      <div className="rounded-lg border border-border bg-card p-6">
        <p className="label-meta">Paper complete</p>
        <p className="mt-2 font-display text-4xl font-semibold text-ink">
          {awarded}
          <span className="text-slate-500"> / {total}</span>
        </p>
        <p className="mt-1 text-[0.875rem] text-slate-600">
          {percent}% on this paper · {paperTitle}
        </p>

        {missed.length > 0 && (
          <div className="mt-5 rounded-md border border-deadline/40 bg-deadline/5 p-4">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-600">Where the marks went</p>
            <ul className="mt-2 space-y-2">
              {missed.slice(0, 12).map((m, i) => (
                <li key={`${m.text}-${i}`} className="flex gap-2 text-[0.8125rem] leading-relaxed text-slate-800">
                  <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-deadline" aria-hidden="true" />
                  <span>
                    <span className="text-slate-500">{m.prompt.slice(0, 60)}…</span> {m.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {results.some((r) => (r.strengths || []).length) && (
          <div className="mt-3 rounded-md border border-border p-4">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-600">What earned marks</p>
            <ul className="mt-2 space-y-1.5">
              {results.flatMap((r) => r.strengths || []).slice(0, 8).map((s, i) => (
                <li key={`${s}-${i}`} className="flex gap-2 text-[0.8125rem] leading-relaxed text-slate-800">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-mastery" aria-hidden="true" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        )}

        <Button
          onClick={() => {
            setResults([]);
            setDone(false);
          }}
          className="mt-5 h-10 rounded-full px-5"
        >
          <RotateCcw className="mr-1.5 h-4 w-4" aria-hidden="true" />
          Sit it again
        </Button>

        <p className="mt-4 text-[11px] leading-relaxed text-slate-500">
          Marked against the platform&apos;s own mark scheme points for each question. It is a practice mark, not an
          examiner&apos;s result — the official mark scheme is linked above.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-slate-500">
        <span>{paperTitle}</span>
        <span>
          {results.length} of {questions.length} marked
          {results.length > 0 ? ` · ${awarded} / ${total} so far` : ""}
        </span>
      </div>
      <QuestionRunner questions={questions} onMarked={handleMarked} onFinished={finish} />
    </div>
  );
}