import { useState } from "react";
import InteractiveShell from "@/components/diagrams/interactive/InteractiveShell";
import Feedback from "@/components/diagrams/interactive/Feedback";
import { gradePlacement } from "@/lib/diagramModel";

/**
 * Place items into the quadrants of a 2×2 — Mendelow, a risk matrix, Eisenhower,
 * Herzberg.
 *
 * Placement is two clicks and no dragging: choose an item, then choose a
 * quadrant. That keeps it usable with a keyboard, on a touch screen and with a
 * screen reader, and it makes the student state a decision before seeing any
 * feedback.
 */
export default function PlaceOnGrid({
  title,
  instructions,
  xLabel,
  yLabel,
  cells = [],
  items = [],
  checkLabel = "Check my placement",
}) {
  const [selected, setSelected] = useState(items[0]?.id ?? null);
  const [placements, setPlacements] = useState({});
  const [checked, setChecked] = useState(false);
  const [message, setMessage] = useState("");

  if (cells.length !== 4 || !items.length) return null;

  const grade = gradePlacement(items, placements);
  const selectedItem = items.find((item) => item.id === selected) || null;

  const assign = (quadrant) => {
    if (!selectedItem) return;
    setPlacements((current) => ({ ...current, [selectedItem.id]: quadrant }));
    setChecked(false);
    setMessage(`${selectedItem.label} placed in ${cells[quadrant].label}.`);
  };

  const reset = () => {
    setPlacements({});
    setChecked(false);
    setMessage("");
    setSelected(items[0]?.id ?? null);
  };

  const check = () => {
    setChecked(true);
    setMessage(
      grade.allCorrect
        ? `All ${grade.total} placed correctly.`
        : `${grade.correctCount} of ${grade.total} correct${grade.unanswered ? `, ${grade.unanswered} not placed` : ""}. Read the explanation for each.`,
    );
  };

  return (
    <InteractiveShell
      title={title}
      instructions={instructions}
      liveMessage={message}
      onReset={reset}
    >
      <div className="grid gap-4 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">1. Choose an item</p>
          <ul className="mt-1.5 space-y-1">
            {items.map((item) => {
              const chosen = placements[item.id];
              const isSelected = item.id === selected;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelected(item.id)}
                    className={`flex w-full items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-left text-[0.8125rem] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                      isSelected
                        ? "border-primary bg-primary/10 font-semibold text-foreground"
                        : "border-border bg-background text-foreground hover:bg-muted"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="shrink-0 text-[0.7rem] font-medium text-muted-foreground">
                      {typeof chosen === "number" ? cells[chosen].label : "not placed"}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
            2. Choose where it belongs
          </p>
          <div className="mt-1.5 grid grid-cols-2 gap-1.5">
            {cells.map((cell, quadrant) => (
              <button
                key={cell.label}
                type="button"
                onClick={() => assign(quadrant)}
                className="rounded-xl border border-border bg-background p-2.5 text-left hover:border-primary hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="block text-[0.75rem] font-semibold leading-snug text-foreground">{cell.label}</span>
                <span className="mt-0.5 block text-[0.7rem] leading-snug text-muted-foreground">{cell.detail}</span>
              </button>
            ))}
          </div>
          {(xLabel || yLabel) && (
            <p className="mt-2 text-[0.7rem] text-muted-foreground">
              {yLabel && <>{yLabel} runs bottom to top. </>}
              {xLabel && <>{xLabel} runs left to right.</>}
            </p>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={check}
        disabled={grade.unanswered === grade.total}
        className="mt-3 h-10 rounded-full bg-action px-4 text-[0.8125rem] font-semibold text-action-foreground hover:bg-action/90 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {checkLabel}
      </button>

      {checked && (
        <div className="mt-3 space-y-1.5">
          <Feedback correct={grade.allCorrect} tone="summary" title={`${grade.correctCount} of ${grade.total} placed correctly`}>
            {grade.allCorrect
              ? "Every item is in the position the model expects. Read the reason for each one below, then try to state the model from memory."
              : "Each item below says where it belongs and why. Move any that are wrong, then check again."}
          </Feedback>
          {grade.results.map((result) => {
            const item = items.find((entry) => entry.id === result.id);
            return (
              <Feedback
                key={result.id}
                correct={result.correct}
                title={`${item.label}: ${typeof result.expected === "number" ? cells[result.expected].label : "—"}`}
              >
                {result.correct ? "" : `You placed it in ${typeof result.chosen === "number" ? cells[result.chosen].label : "no quadrant"}. `}
                {item.why}
              </Feedback>
            );
          })}
        </div>
      )}
    </InteractiveShell>
  );
}