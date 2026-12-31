import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import InteractiveShell from "@/components/diagrams/interactive/InteractiveShell";

/**
 * Move one stage at a time through a cycle or a chain — PDSA, DMAIC, five whys,
 * the capability process.
 *
 * Each step carries the reason it exists, so the student meets the logic of the
 * sequence rather than a list of stage names. The counter says where they are,
 * which matters in a cycle: knowing you are on step 3 of 4 is what stops a
 * learner treating the loop as a straight line.
 */
export default function ProcessStepper({ title, instructions, steps = [], startLabel = "Start", nextLabel = "Next stage" }) {
  const [index, setIndex] = useState(0);
  const [started, setStarted] = useState(false);
  const [message, setMessage] = useState("");

  if (steps.length < 2) return null;

  const step = steps[index];
  const atEnd = index === steps.length - 1;

  const reset = () => {
    setIndex(0);
    setStarted(false);
    setMessage("");
  };

  const go = (direction) => {
    const next = Math.min(steps.length - 1, Math.max(0, index + direction));
    setIndex(next);
    setStarted(true);
    setMessage(`Step ${next + 1} of ${steps.length}: ${steps[next].label}.`);
  };

  return (
    <InteractiveShell title={title} instructions={instructions} liveMessage={message} onReset={reset}>
      <div className="flex items-center gap-1.5" aria-hidden="true">
        {steps.map((entry, position) => (
          <span
            key={entry.label}
            className={`h-1.5 flex-1 rounded-full ${position <= index && started ? "bg-primary" : position === 0 ? "bg-primary/40" : "bg-muted"}`}
          />
        ))}
      </div>
      <p className="mt-1.5 text-[0.7rem] font-semibold uppercase tracking-wide text-muted-foreground">
        Step {index + 1} of {steps.length}
      </p>

      <div className="mt-2 rounded-xl border border-border bg-background p-3">
        <p className="text-[0.9375rem] font-semibold text-foreground">{step.label}</p>
        {step.detail && <p className="mt-1 text-[0.8125rem] leading-relaxed text-foreground">{step.detail}</p>}
        {step.why && (
          <p className="mt-2 border-t border-border pt-2 text-[0.75rem] leading-relaxed text-muted-foreground">
            <span className="font-semibold text-foreground">Why this step: </span>
            {step.why}
          </p>
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        {!started ? (
          <button
            type="button"
            onClick={() => go(1)}
            className="h-10 rounded-full bg-action px-4 text-[0.8125rem] font-semibold text-action-foreground hover:bg-action/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {startLabel}
          </button>
        ) : (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              disabled={index === 0}
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-border bg-background px-3 text-[0.8125rem] font-semibold text-foreground hover:bg-muted disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              disabled={atEnd}
              className="inline-flex h-10 items-center gap-1.5 rounded-full bg-action px-4 text-[0.8125rem] font-semibold text-action-foreground hover:bg-action/90 disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {nextLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {atEnd && started && (
        <p className="mt-3 rounded-xl bg-primary/10 px-3 py-2 text-[0.8125rem] leading-relaxed text-foreground">
          That is the last stage. In a cycle it returns to stage 1: the output of this step becomes the input to the next
          round, which is why the improvement is continuous rather than finished.
        </p>
      )}
    </InteractiveShell>
  );
}