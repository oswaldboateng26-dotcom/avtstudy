import { Link } from "@tanstack/react-router";
import { Flame } from "lucide-react";
import ProgressBar from "@/components/app/ProgressBar";

/** Streak, today's minutes against the student's own goal, and the last seven days. */
export default function WeekPanel({ streak, goal, week }) {
  const today = week[week.length - 1].minutes;
  const total = week.reduce((sum, d) => sum + d.minutes, 0);
  const max = Math.max(1, ...week.map((d) => d.minutes));

  return (
    <section aria-labelledby="your-week" className="flex flex-col rounded-xl border border-border bg-card p-6">
      <div className="flex items-baseline justify-between gap-3">
        <h2 id="your-week" className="text-[1.0625rem] font-semibold text-ink">
          Your week
        </h2>
        <Link to="/progress" className="text-[0.8125rem] font-semibold text-ink underline-offset-4 hover:underline">
          Full progress
        </Link>
      </div>

      <p className="mt-5 flex items-center gap-2 text-[1.375rem] font-semibold leading-tight tracking-[-0.02em] text-ink">
        <Flame className={streak ? "h-5 w-5 text-goldbar" : "h-5 w-5 text-slate-400"} aria-hidden="true" />
        {streak ? `${streak}-day streak` : "No current streak"}
      </p>
      <p className="mt-1 text-[0.8125rem] leading-relaxed text-slate-600">
        {streak
          ? "Complete a question, card or knowledge check each day to keep it."
          : "Complete a question, card or knowledge check today to start one."}
      </p>

      <div className="mt-5 flex items-baseline justify-between text-[0.8125rem]">
        <span className="text-slate-600">Studied today</span>
        <span className="font-semibold text-ink">
          {today} of {goal} min
        </span>
      </div>
      <ProgressBar value={(today / goal) * 100} className="mt-2" label="Today's study goal" />

      <div className="mt-auto pt-6">
        <p className="text-[0.8125rem] text-slate-600">
          {total ? `${total} min in the last 7 days` : "No study time in the last 7 days"}
        </p>
        {total > 0 && <ol className="mt-3 grid grid-cols-7 gap-2">
          {week.map((day) => (
            <li key={day.date} className="text-center">
              <span className="sr-only">
                {day.name}: {day.minutes} minutes
              </span>
              <span className="flex h-14 items-end border-b border-border" aria-hidden="true">
                <span
                  className="w-full rounded-t-sm bg-action"
                  style={{ height: day.minutes ? `${Math.max(8, (day.minutes / max) * 100)}%` : 0 }}
                />
              </span>
              <span className="mt-1.5 block text-[0.75rem] text-slate-600" aria-hidden="true">
                {day.name.slice(0, 1)}
              </span>
            </li>
          ))}
        </ol>}
      </div>
    </section>
  );
}