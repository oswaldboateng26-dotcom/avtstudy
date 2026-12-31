import { CheckCircle2, XCircle } from "lucide-react";

/**
 * The result of one answer, or of the whole exercise.
 *
 * A wrong answer is never just "no": it says what the right position is and why,
 * because the correction is the teaching. `tone="summary"` is used for the
 * overall score above the per-item detail.
 */
export default function Feedback({ correct, title, children, tone = "item" }) {
  const good = Boolean(correct);
  const Icon = good ? CheckCircle2 : XCircle;
  return (
    <div
      className={
        tone === "summary"
          ? "rounded-xl border border-border bg-background p-3"
          : "rounded-lg border border-border/70 bg-background px-2.5 py-2"
      }
    >
      <p className="flex items-start gap-1.5 text-[0.8125rem] font-semibold text-foreground">
        <Icon
          className={`mt-0.5 h-4 w-4 shrink-0 ${good ? "text-mastery" : "text-deadline"}`}
          aria-hidden="true"
        />
        <span>
          {title}
          <span className="sr-only">{good ? " Correct." : " Not correct yet."}</span>
        </span>
      </p>
      {children && <div className="mt-1 text-[0.75rem] leading-relaxed text-muted-foreground">{children}</div>}
    </div>
  );
}