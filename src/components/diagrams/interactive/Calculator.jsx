import InteractiveShell from "@/components/diagrams/interactive/InteractiveShell";

/**
 * The shared shell for the four finance calculators.
 *
 * Every figure a calculator shows is produced by `src/lib/diagramModel.js`, and
 * every calculator states its assumptions and its working underneath the answer.
 * A number without its method is not teaching, and an unrounded number presented
 * as fact is worse than none: the working line shows what was rounded.
 */
export default function Calculator({ title, instructions, children, resultLabel, resultValue, resultNote, working, footnote, liveMessage, onReset }) {
  return (
    <InteractiveShell title={title} instructions={instructions} liveMessage={liveMessage} onReset={onReset}>
      <div className="space-y-3">{children}</div>

      <div className="mt-4 rounded-xl border border-border bg-background p-3" aria-live="polite">
        <p className="text-[0.7rem] font-semibold uppercase tracking-wide text-muted-foreground">{resultLabel}</p>
        <p className="mt-0.5 text-2xl font-bold leading-none text-foreground">{resultValue}</p>
        {resultNote && <p className="mt-1.5 text-[0.8125rem] font-medium text-foreground">{resultNote}</p>}
        {working && (
          <p className="mt-2 border-t border-border pt-2 text-[0.75rem] leading-relaxed text-muted-foreground">
            <span className="font-semibold text-foreground">Working: </span>
            {working}
          </p>
        )}
        {footnote && <p className="mt-1.5 text-[0.7rem] leading-relaxed text-muted-foreground">{footnote}</p>}
      </div>
    </InteractiveShell>
  );
}

/** One labelled slider, used by every calculator so the controls behave alike. */
export function CalcSlider({ label, value, onChange, min, max, step = 1, display }) {
  return (
    <label className="block">
      <span className="flex items-baseline justify-between gap-2 text-[0.8125rem] font-medium text-foreground">
        <span>{label}</span>
        <span className="font-semibold tabular-nums">{display ?? value}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={String(display ?? value)}
        onChange={(event) => onChange(Number(event.target.value))}
        className="mt-1 h-9 w-full accent-[hsl(var(--action))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      />
    </label>
  );
}