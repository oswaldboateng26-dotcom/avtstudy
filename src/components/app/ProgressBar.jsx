import { cn } from "@/lib/utils";

/**
 * A progress bar. `tone` is either "festive" (the Christmas gradient: evergreen
 * to gold to holly) or any background class, which is what the question-accuracy
 * bar passes. A bar that reaches 100% gets a slow gold sheen — the only motion
 * here, and it stops entirely for reduced-motion visitors.
 */
// The gold stop is a darker gold made for graphics (`--gold-bar`): the brand
// gold is a surface colour and only reaches about 1.6:1 on a white card, while
// this one clears the 3:1 non-text contrast the progress indicator needs. Green
// and red are already dark enough, so the festive identity is unchanged.
const FESTIVE = "bg-gradient-to-r from-mastery via-goldbar to-holly";

export default function ProgressBar({ value = 0, className, tone = "primary", height = "h-1.5", label }) {
  const pct = Math.max(0, Math.min(100, Math.round(value)));
  const fill = tone === "festive" ? FESTIVE : tone === "primary" ? "bg-primary" : tone;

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
        className={cn("relative h-full overflow-hidden rounded-full transition-all duration-500", fill, pct >= 100 && "festive-sheen")}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}