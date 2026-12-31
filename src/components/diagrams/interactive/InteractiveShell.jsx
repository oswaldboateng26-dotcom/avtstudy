import { RotateCcw } from "lucide-react";

/**
 * The chrome every interactive primitive shares.
 *
 * One frame means every interaction in the course looks and behaves the same:
 * a title, an instruction that says what to do (not what to conclude), the
 * interaction itself, a live region that announces the result to a screen
 * reader, and a reset. The live region is a single `role="status"` element so a
 * keyboard or screen-reader user hears one clear sentence rather than a stream
 * of updates.
 */
export default function InteractiveShell({ title, instructions, liveMessage, onReset, resetLabel = "Start again", children }) {
  return (
    <section
      aria-label={title}
      className="not-prose my-7 overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
    >
      <div className="border-b border-border px-4 py-3 sm:px-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">Interactive</p>
        <h3 className="mt-1 text-base font-semibold text-foreground sm:text-lg">{title}</h3>
        {instructions && <p className="mt-1 text-[0.8125rem] leading-relaxed text-muted-foreground">{instructions}</p>}
      </div>

      <div className="px-4 py-4 sm:px-5">{children}</div>

      <div className="border-t border-border bg-muted/40 px-4 py-2.5 sm:px-5">
        <p role="status" aria-live="polite" className="min-h-[1.25rem] text-[0.8125rem] font-medium text-foreground">
          {liveMessage || ""}
        </p>
        {onReset && (
          <button
            type="button"
            onClick={onReset}
            className="mt-1.5 inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-2.5 py-1.5 text-[0.75rem] font-semibold text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            {resetLabel}
          </button>
        )}
      </div>
    </section>
  );
}