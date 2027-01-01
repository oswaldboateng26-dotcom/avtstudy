import { useId, useState } from "react";
import { SPAN_RANGE, spanReading } from "@/lib/organisationStructures";

/**
 * Span of control, made adjustable.
 *
 * A range input, so it works with arrow keys, Home and End as well as touch.
 * The reading is announced politely, and the report boxes are decorative: the
 * same number is in the sentence, so nothing depends on seeing them.
 */
export default function SpanOfControl() {
  const [count, setCount] = useState(SPAN_RANGE.defaultValue);
  const id = useId();
  const reading = spanReading(count);

  return (
    <div className="mt-3 rounded-xl border border-border bg-background p-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-primary">Span of control</p>
      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
        The span of control is the number of people who report directly to one manager. Move the slider to see what a
        narrow or wide span does to supervision, layers and cost.
      </p>

      <label htmlFor={id} className="mt-3 block text-sm font-semibold text-foreground">
        Direct reports per manager
      </label>
      <div className="mt-1 flex items-center gap-3">
        <input
          id={id}
          type="range"
          min={SPAN_RANGE.min}
          max={SPAN_RANGE.max}
          step={1}
          value={count}
          onChange={(event) => setCount(Number(event.target.value))}
          aria-valuetext={`${count} direct reports, ${reading.band.toLowerCase()} span of control`}
          className="h-6 w-full max-w-xs accent-[hsl(var(--primary))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        />
        <output htmlFor={id} className="min-w-[2.5rem] rounded-md bg-muted px-2 py-1 text-center text-sm font-bold text-foreground">
          {count}
        </output>
      </div>

      <div className="mt-3 flex items-center gap-2" aria-hidden="true">
        <span className="rounded-md bg-primary px-2 py-1 text-[0.7rem] font-bold text-primary-foreground">Manager</span>
        <span className="text-muted-foreground">→</span>
        <div className="flex flex-wrap gap-1">
          {Array.from({ length: count }).map((_, index) => (
            <span key={index} className="h-6 w-6 rounded border border-border bg-card text-center text-[0.65rem] leading-[1.4rem] text-foreground">
              {index + 1}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-3 rounded-lg bg-muted/50 p-3" aria-live="polite">
        <p className="text-sm font-semibold text-foreground">
          {reading.band} span — {reading.headline}
        </p>
        <ul className="mt-1.5 space-y-1 text-sm leading-relaxed text-foreground">
          <li>{reading.supervision}</li>
          <li>{reading.structure}</li>
          <li>{reading.cost}</li>
        </ul>
      </div>
    </div>
  );
}