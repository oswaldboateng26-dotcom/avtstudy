import { useState } from "react";
import { Lightbulb, Plus } from "lucide-react";
import { ACTIVITY_LABELS } from "@/lib/study";
import { subjectTone } from "@/components/app/planner/WeekColumn";

/**
 * Suggestions, never instructions. Each one comes from the student's own
 * progress data and only enters the week when they add it.
 */
export default function SuggestionsPanel({ suggestions, days, onAccept }) {
  const [day, setDay] = useState("");

  return (
    <section className="rounded-lg border border-border bg-card">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-3">
        <div className="flex items-center gap-2">
          <Lightbulb className="h-4 w-4 text-deadline" aria-hidden="true" />
          <h2 className="text-[0.9375rem] font-semibold text-ink">Suggested from your progress</h2>
        </div>
        <div className="flex items-center gap-2">
          <label htmlFor="suggestion-day" className="text-[11px] text-slate-500">
            Add to
          </label>
          <select
            id="suggestion-day"
            value={day}
            onChange={(e) => setDay(e.target.value)}
            className="h-8 rounded-md border border-border bg-card px-2 text-[11.5px] font-medium text-ink"
          >
            {days.map((d) => (
              <option key={d.iso} value={d.iso}>
                {d.short}
              </option>
            ))}
          </select>
        </div>
      </div>

      {suggestions.length === 0 ? (
        <p className="px-4 py-5 text-[0.8125rem] leading-relaxed text-slate-600">
          Nothing to suggest yet. Add a few blocks of your own and suggestions will follow what you have studied.
        </p>
      ) : (
        <ul className="divide-y divide-border">
          {suggestions.map((s) => (
            <li key={s.topic_id + s.activity} className="flex items-center gap-3 px-4 py-2.5">
              <span className={"h-1.5 w-1.5 shrink-0 rounded-full " + subjectTone(s.subject_name)} aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[0.8125rem] font-medium text-ink">{s.topic_title}</p>
                <p className="text-[11px] text-slate-500">
                  {s.subject_name} · {ACTIVITY_LABELS[s.activity] || s.activity} · {s.minutes}m · {s.reason}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onAccept(s, day)}
                className="flex h-8 shrink-0 items-center gap-1 rounded-md border border-border px-2 text-[11px] font-semibold text-slate-700 hover:border-slate-400 hover:text-ink"
              >
                <Plus className="h-3 w-3" aria-hidden="true" />
                Add
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}