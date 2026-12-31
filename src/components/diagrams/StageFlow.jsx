import DiagramFrame from "@/components/diagrams/DiagramFrame";

/**
 * Ordered stages — Lewin, Kotter, ADKAR, PDSA, DMAIC, a lifecycle.
 *
 * Vertical on a phone and horizontal from `sm` up, because five numbered stages
 * side by side are unreadable at 360px but read naturally as a column. Each
 * stage's detail sits under its label so the diagram teaches, not just names.
 */
export default function StageFlow({ title, caption, howToRead, stages = [], numbered = true, footnote }) {
  if (!stages.length) return null;

  return (
    <DiagramFrame title={title} caption={caption} howToRead={howToRead} footnote={footnote}>
      <ol className="flex flex-col gap-2 sm:flex-row sm:items-stretch sm:gap-1.5">
        {stages.map((stage, index) => (
          <li key={stage.label} className="flex flex-1 items-stretch gap-1.5">
            <div className="flex-1 rounded-xl border border-border bg-background p-3">
              <div className="flex items-center gap-2">
                {numbered && (
                  <span
                    aria-hidden="true"
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-[0.7rem] font-bold text-primary-foreground"
                  >
                    {index + 1}
                  </span>
                )}
                <p className="text-[0.8125rem] font-semibold leading-snug text-foreground">{stage.label}</p>
              </div>
              {stage.detail && (
                <p className="mt-1.5 text-[0.75rem] leading-relaxed text-muted-foreground">{stage.detail}</p>
              )}
            </div>
            {index < stages.length - 1 && (
              <span aria-hidden="true" className="hidden self-center text-muted-foreground sm:block">
                →
              </span>
            )}
          </li>
        ))}
      </ol>
    </DiagramFrame>
  );
}