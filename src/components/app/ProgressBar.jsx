import { cn } from "@/lib/utils";

/**
 * A progress bar. `tone` is either "festive" (the Christmas gradient: evergreen
 * to gold to holly) or any background class, which is what the question-accuracy
 * bar passes. A bar that reaches 100% gets a slow gold sheen — the only motion
 * here, and it stops entirely for reduced-motion visitors.
 */
const FESTIVE = "bg-gradient-to-r from-mastery via-gold to-holly";

export default function ProgressBar({ value = 0, className, tone = "primary", height = "h-1.5" }) {
  const pct = Math.max(0, Math.min(100, Math.round(value)));
  const fill = tone === "festive" ? FESTIVE : tone === "primary" ? "bg-primary" : tone;

  return (
    <div
      className={cn("w-full overflow-hidden rounded-full bg-slate-100", height, className)}
      role="progressbar"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={cn("relative h-full overflow-hidden rounded-full transition-all duration-500", fill, pct >= 100 && "festive-sheen")}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}