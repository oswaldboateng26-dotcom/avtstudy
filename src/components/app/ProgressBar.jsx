import { cn } from "@/lib/utils";

/**
 * A progress bar. `tone` is "primary" (gold) or any background class. A bar that
 * reaches 100% gets one sheen, which reduced-motion visitors never see.
 */

export default function ProgressBar({ value = 0, className, tone = "primary", height = "h-1.5", label }) {
  const pct = Math.max(0, Math.min(100, Math.round(value)));
  const fill = tone === "primary" ? "bg-primary" : tone;

  return (
    <div
      className={cn("w-full overflow-hidden rounded-full bg-slate-100", height, className)}
      role="progressbar"
      // A bar on its own is announced as a bare percentage; `label` says what
      // the percentage is of.
      aria-label={label}
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={cn("relative h-full overflow-hidden rounded-full transition-all duration-500", fill, pct >= 100 && "completion-sheen")}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}