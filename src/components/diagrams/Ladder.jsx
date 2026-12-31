import DiagramFrame from "@/components/diagrams/DiagramFrame";

/**
 * Ordered severity or maturity — enforcement powers, CSR approaches, behaviour
 * escalation, benchmarking.
 *
 * Read from the bottom up: the lowest rung is where a situation starts and the
 * top rung is where it can end, so the order carries meaning rather than just
 * ranking options.
 */
export default function Ladder({ title, caption, howToRead, steps = [], startLabel = "Starts here", footnote }) {
  if (steps.length < 2) return null;

  return (
    <DiagramFrame title={title} caption={caption} howToRead={howToRead} footnote={footnote}>
      <ol className="flex flex-col-reverse gap-1.5">
        {steps.map((step, index) => (
          <li
            key={step.label}
            className="flex items-stretch gap-2"
            style={{ paddingLeft: `${index * 6}%` }}
          >
            <span
              aria-hidden="true"
              className="flex w-6 shrink-0 items-center justify-center rounded-md bg-muted text-[0.7rem] font-bold text-foreground"
            >
              {index + 1}
            </span>
            <div className="flex-1 rounded-lg border border-border bg-background px-3 py-2">
              <p className="text-[0.8125rem] font-semibold leading-snug text-foreground">{step.label}</p>
              {step.detail && (
                <p className="mt-0.5 text-[0.75rem] leading-relaxed text-muted-foreground">{step.detail}</p>
              )}
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-2 text-[0.7rem] font-semibold uppercase tracking-wide text-muted-foreground">
        {startLabel} — read upwards
      </p>
    </DiagramFrame>
  );
}