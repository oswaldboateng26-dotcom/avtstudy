import { cn } from "@/lib/utils";

export default function ProgressBar({ value = 0, className, tone = "bg-primary", height = "h-1" }) {
  const pct = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div
      className={cn("w-full overflow-hidden bg-secondary", height, className)}
      role="progressbar"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div className={cn("h-full transition-all duration-500", tone)} style={{ width: `${pct}%` }} />
    </div>
  );
}