import { useState } from "react";
import InteractiveShell from "@/components/diagrams/interactive/InteractiveShell";
import Feedback from "@/components/diagrams/interactive/Feedback";
import { gradeSorting } from "@/lib/diagramModel";

/**
 * Classify items into named buckets — motivators and hygiene factors, capital and
 * revenue, maintain and improve.
 *
 * An optional follow-up question turns classification into judgement: once the
 * items are sorted, the student has to say what the analysis implies, which is
 * what an examined answer actually asks for.
 */
export default function Sorter({
  title,
  instructions,
  buckets = [],
  items = [],
  followUp = null,
  checkLabel = "Check my answers",
}) {
  const [selected, setSelected] = useState(items[0]?.id ?? null);
  const [assignments, setAssignments] = useState({});
  const [checked, setChecked] = useState(false);
  const [choice, setChoice] = useState(null);
  const [message, setMessage] = useState("");

  if (buckets.length < 2 || !items.length) return null;

  const grade = gradeSorting(items, assignments);
  const selectedItem = items.find((item) => item.id === selected) || null;
  const bucketLabel = (id) => buckets.find((bucket) => bucket.id === id)?.label || "";

  const assign = (bucketId) => {
    if (!selectedItem) return;
    setAssignments((current) => ({ ...current, [selectedItem.id]: bucketId }));
    setChecked(false);
    setMessage(`${selectedItem.label} put under ${bucketLabel(bucketId)}.`);
  };

  const reset = () => {
    setAssignments({});
    setChecked(false);
    setChoice(null);
    setMessage("");
    setSelected(items[0]?.id ?? null);
  };

  const check = () => {
    setChecked(true);
    setMessage(
      grade.allCorrect
        ? `All ${grade.total} classified correctly.`
        : `${grade.correctCount} of ${grade.total} correct${grade.unanswered ? `, ${grade.unanswered} not placed` : ""}.`,
    );
  };

  const followUpOption = followUp && choice !== null ? followUp.options[choice] : null;

  return (
    <InteractiveShell title={title} instructions={instructions} liveMessage={message} onReset={reset}>
      <div className="grid gap-4 sm:grid-cols-[1fr_1fr]">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">1. Choose an item</p>
          <ul className="mt-1.5 space-y-1">
            {items.map((item) => {
              const chosen = assignments[item.id];
              const isSelected = item.id === selected;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelected(item.id)}
                    className={`flex w-full items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-left text-[0.8125rem] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                      isSelected
                        ? "border-primary bg-primary/10 font-semibold text-foreground"
                        : "border-border bg-background text-foreground hover:bg-muted"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="shrink-0 text-[0.7rem] font-medium text-muted-foreground">
                      {chosen ? bucketLabel(chosen) : "not placed"}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">2. Choose the bucket</p>
          <div className="mt-1.5 space-y-1.5">
            {buckets.map((bucket) => (
              <button
                key={bucket.id}
                type="button"
                onClick={() => assign(bucket.id)}
                className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-left hover:border-primary hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="block text-[0.8125rem] font-semibold text-foreground">{bucket.label}</span>
                {bucket.detail && (
                  <span className="mt-0.5 block text-[0.7rem] leading-snug text-muted-foreground">{bucket.detail}</span>
                )}
              </button>
            ))}
          </div>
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
          <Feedback correct={grade.allCorrect} tone="summary" title={`${grade.correctCount} of ${grade.total} correct`}>
            {grade.allCorrect
              ? "Every item is classified correctly. The reason for each is below."
              : "Each item says where it belongs and why. Move any that are wrong, then check again."}
          </Feedback>
          {grade.results.map((result) => {
            const item = items.find((entry) => entry.id === result.id);
            return (
              <Feedback key={result.id} correct={result.correct} title={`${item.label}: ${bucketLabel(result.expected)}`}>
                {result.correct ? "" : `You chose ${bucketLabel(result.chosen) || "nothing"}. `}
                {item.why}
              </Feedback>
            );
          })}
        </div>
      )}

      {followUp && checked && grade.allCorrect && (
        <fieldset className="mt-4 rounded-xl border border-border bg-background p-3">
          <legend className="px-1 text-[0.8125rem] font-semibold text-foreground">{followUp.question}</legend>
          <div className="mt-2 space-y-1.5">
            {followUp.options.map((option, index) => (
              <label
                key={option.label}
                className={`flex cursor-pointer items-start gap-2 rounded-lg border px-2.5 py-2 text-[0.8125rem] ${
                  choice === index ? "border-primary bg-primary/10" : "border-border bg-card hover:bg-muted"
                }`}
              >
                <input
                  type="radio"
                  name={`${title}-follow-up`}
                  className="mt-1"
                  checked={choice === index}
                  onChange={() => {
                    setChoice(index);
                    setMessage("");
                  }}
                />
                <span className="text-foreground">{option.label}</span>
              </label>
            ))}
          </div>
          {followUpOption && (
            <div className="mt-2">
              <Feedback correct={followUpOption.correct} title={followUpOption.correct ? "That is the strongest answer" : "Not the strongest answer"}>
                {followUpOption.why}
              </Feedback>
            </div>
          )}
        </fieldset>
      )}
    </InteractiveShell>
  );
}