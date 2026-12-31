import { useState } from "react";
import { ArrowDown, ArrowUp } from "lucide-react";
import InteractiveShell from "@/components/diagrams/interactive/InteractiveShell";
import Feedback from "@/components/diagrams/interactive/Feedback";
import { gradeOrdering, stableShuffle } from "@/lib/diagramModel";

/**
 * Put the stages of a model in the right order — Kotter, Lewin, ADKAR, PDSA, the
 * record lifecycle.
 *
 * The order starts shuffled from a seed, never at random, so the server and the
 * browser agree on the first render. Moves use buttons rather than dragging:
 * dragging is the one interaction that reliably fails on a keyboard and on a
 * touch screen at the same time.
 */
export default function StageOrder({ title, instructions, stages = [], checkLabel = "Check the order" }) {
  const seed = `${title || "order"}-${stages.length}`;
  const shuffled = () => stableShuffle(stages, seed).map((stage) => stage.id);
  const [order, setOrder] = useState(shuffled);
  const [checked, setChecked] = useState(false);
  const [message, setMessage] = useState("");

  if (stages.length < 3) return null;

  const byId = new Map(stages.map((stage) => [stage.id, stage]));
  const grade = gradeOrdering(stages, order);

  const move = (index, direction) => {
    const target = index + direction;
    if (target < 0 || target >= order.length) return;
    const next = [...order];
    [next[index], next[target]] = [next[target], next[index]];
    setOrder(next);
    setChecked(false);
    setMessage("");
  };

  const reset = () => {
    setOrder(shuffled());
    setChecked(false);
    setMessage("");
  };

  const check = () => {
    setChecked(true);
    setMessage(
      grade.correct
        ? "The whole sequence is right."
        : `${grade.correctCount} of ${grade.total} stages are in the right position.`,
    );
  };

  return (
    <InteractiveShell title={title} instructions={instructions} liveMessage={message} onReset={reset}>
      <ol className="space-y-1.5">
        {order.map((id, index) => {
          const stage = byId.get(id);
          const rightHere = checked && grade.positions[index];
          const wrongHere = checked && !grade.positions[index];
          return (
            <li
              key={id}
              className={`flex items-center gap-2 rounded-lg border px-2.5 py-2 ${
                rightHere ? "border-mastery/60 bg-mastery/10" : wrongHere ? "border-deadline/60 bg-deadline/10" : "border-border bg-background"
              }`}
            >
              <span aria-hidden="true" className="w-4 text-[0.75rem] font-bold text-muted-foreground">
                {index + 1}
              </span>
              <div className="flex-1">
                <p className="text-[0.8125rem] font-semibold leading-snug text-foreground">{stage.label}</p>
                {stage.detail && <p className="mt-0.5 text-[0.72rem] leading-snug text-muted-foreground">{stage.detail}</p>}
              </div>
              <div className="flex shrink-0 gap-1">
                <button
                  type="button"
                  onClick={() => move(index, -1)}
                  disabled={index === 0}
                  aria-label={`Move ${stage.label} earlier`}
                  className="rounded-md border border-border bg-card p-1.5 text-foreground hover:bg-muted disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => move(index, 1)}
                  disabled={index === order.length - 1}
                  aria-label={`Move ${stage.label} later`}
                  className="rounded-md border border-border bg-card p-1.5 text-foreground hover:bg-muted disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </li>
          );
        })}
      </ol>

      <button
        type="button"
        onClick={check}
        className="mt-3 h-10 rounded-full bg-action px-4 text-[0.8125rem] font-semibold text-action-foreground hover:bg-action/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {checkLabel}
      </button>

      {checked && (
        <div className="mt-3 space-y-1.5">
          <Feedback correct={grade.correct} tone="summary" title={`${grade.correctCount} of ${grade.total} positions correct`}>
            {grade.correct ? "You can reproduce the sequence. Say it aloud once without looking." : "The correct sequence is:"}
          </Feedback>
          {!grade.correct && (
            <ol className="rounded-lg border border-border bg-background p-2.5 text-[0.75rem] leading-relaxed text-foreground">
              {stages.map((stage, index) => (
                <li key={stage.id}>
                  {index + 1}. {stage.label}
                </li>
              ))}
            </ol>
          )}
        </div>
      )}
    </InteractiveShell>
  );
}