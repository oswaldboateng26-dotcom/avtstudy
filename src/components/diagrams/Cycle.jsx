import DiagramFrame from "@/components/diagrams/DiagramFrame";

/**
 * A closed loop — PDSA, Scrum, the development cycle, continuous improvement.
 *
 * The ring shows that the last stage returns to the first; the numbered list
 * beneath carries the detail, so nothing depends on a label fitting inside a
 * small box on a phone.
 */
export default function Cycle({ title, caption, howToRead, steps = [], footnote }) {
  if (steps.length < 3) return null;

  const radius = 37;

  return (
    <DiagramFrame title={title} caption={caption} howToRead={howToRead} footnote={footnote}>
      <div className="mx-auto w-full max-w-[380px]">
        <div className="relative aspect-square w-full">
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 h-[62%] w-[62%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-border"
          />
          {/* Narrow enough to clear the stage boxes that sit on the ring's left and right. */}
          <p className="absolute left-1/2 top-1/2 w-[30%] -translate-x-1/2 -translate-y-1/2 text-center text-[0.6rem] font-semibold uppercase leading-tight tracking-wide text-muted-foreground">
            {title || "Cycle"}
          </p>
          {steps.map((step, index) => {
            const angle = ((360 / steps.length) * index - 90) * (Math.PI / 180);
            const left = 50 + radius * Math.cos(angle);
            const top = 50 + radius * Math.sin(angle);
            return (
              <div
                key={step.label}
                className="absolute w-[40%] -translate-x-1/2 -translate-y-1/2 rounded-lg border border-border bg-background px-2 py-1.5 text-center shadow-sm"
                style={{ left: `${left}%`, top: `${top}%` }}
              >
                <span className="block text-[0.65rem] font-bold text-primary">{index + 1}</span>
                <span className="block text-[0.7rem] font-semibold leading-tight text-foreground">{step.label}</span>
              </div>
            );
          })}
        </div>
      </div>
      <ol className="mt-4 space-y-1.5">
        {steps.map((step, index) => (
          <li key={step.label} className="flex gap-2 text-[0.75rem] leading-relaxed text-foreground">
            <span aria-hidden="true" className="font-semibold text-muted-foreground">
              {index + 1}.
            </span>
            <span>
              <span className="font-semibold">{step.label}</span>
              {step.detail ? ` — ${step.detail}` : ""}
            </span>
          </li>
        ))}
      </ol>
      <p className="mt-2 text-[0.7rem] font-semibold uppercase tracking-wide text-muted-foreground">
        Stage {steps.length} returns to stage 1
      </p>
    </DiagramFrame>
  );
}