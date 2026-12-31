import DiagramFrame from "@/components/diagrams/DiagramFrame";

/**
 * A 2×2 grid with named axes — Mendelow, a risk matrix, Eisenhower, Herzberg.
 *
 * Cells arrive in reading order: top-left, top-right, bottom-left, bottom-right.
 * The axis labels are real text on both sides of the grid, so the position of a
 * cell is stated rather than implied by where it happens to be drawn.
 */
export default function Quadrant({
  title,
  caption,
  howToRead,
  xLabel,
  yLabel,
  xEnds = ["low", "high"],
  yEnds = ["low", "high"],
  cells = [],
  footnote,
}) {
  if (cells.length !== 4) return null;

  return (
    <DiagramFrame title={title} caption={caption} howToRead={howToRead} footnote={footnote}>
      <div className="flex flex-col gap-2">
        {yLabel && (
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
            {yLabel}: {yEnds[0]} (bottom) to {yEnds[1]} (top)
          </p>
        )}
        <div className="flex gap-2">
          <div className="flex flex-col justify-between py-1 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
            <span>{yEnds[1]}</span>
            <span>{yEnds[0]}</span>
          </div>
          <div className="grid flex-1 grid-cols-2 gap-1.5">
            {cells.map((cell, index) => (
              <div
                key={cell.label}
                className={`rounded-xl border p-2.5 sm:p-3 ${
                  index === 0 || index === 3 ? "border-border bg-background" : "border-border bg-muted/40"
                }`}
              >
                <p className="text-[0.8125rem] font-semibold leading-snug text-foreground">{cell.label}</p>
                {cell.detail && (
                  <p className="mt-1 text-[0.75rem] leading-relaxed text-muted-foreground">{cell.detail}</p>
                )}
              </div>
            ))}
          </div>
        </div>
        {xLabel && (
          <div className="flex items-center justify-between px-6 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
            <span>
              {xEnds[0]} {xLabel}
            </span>
            <span>
              {xEnds[1]} {xLabel}
            </span>
          </div>
        )}
      </div>
    </DiagramFrame>
  );
}