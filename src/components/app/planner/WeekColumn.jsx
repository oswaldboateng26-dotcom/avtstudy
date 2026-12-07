import { Check, Plus, Sparkles } from "lucide-react";

const TONES = ["bg-primary", "bg-deadline", "bg-mastery", "bg-slate-500"];

/** A stable colour per subject, so the week reads at a glance. */
export function subjectTone(subjectName) {
  const name = subjectName || "";
  let hash = 0;
  for (let i = 0; i < name.length; i += 1) hash += name.charCodeAt(i);
  return TONES[hash % TONES.length];
}

export default function WeekColumn({
  label,
  dayNumber,
  monthShort,
  isToday,
  items,
  suggestions = [],
  onToggle,
  onEdit,
  onAdd,
  onAccept,
}) {
  const total = items.reduce((sum, item) => sum + (item.minutes || 0), 0);
  const done = items.filter((item) => item.done).length;

  return (
    <div className={"flex min-h-[13rem] flex-col bg-card " + (isToday ? "bg-primary/[0.06]" : "")}>
      <div
        className={
          "flex items-baseline justify-between gap-2 border-b border-border px-2.5 py-2 " +
          (isToday ? "bg-primary/25" : "bg-surface/70")
        }
      >
        <div>
          <p className="text-[0.625rem] font-semibold uppercase tracking-[0.12em] text-slate-600">{label}</p>
          <p className="font-display text-[1.0625rem] font-semibold leading-tight text-ink">
            {dayNumber}
            {monthShort ? <span className="ml-1 text-[10px] font-medium uppercase text-slate-500">{monthShort}</span> : null}
          </p>
        </div>
        {isToday ? (
          <span className="rounded bg-ink px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">Today</span>
        ) : (
          <span className="text-[10.5px] font-medium text-slate-600">{total ? total + "m" : "free"}</span>
        )}
      </div>

      <ul className="flex-1 space-y-1.5 p-1.5">
        {items.map((item) => (
          <li key={item.id} className="flex items-start gap-1.5 rounded-md border border-border bg-card p-1.5">
            <button
              type="button"
              onClick={() => onToggle(item)}
              aria-label={item.done ? "Mark as not done" : "Mark as done"}
              aria-pressed={Boolean(item.done)}
              className={
                "mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border " +
                (item.done ? "border-mastery bg-mastery text-white" : "border-slate-400 bg-card")
              }
            >
              {item.done ? <Check className="h-3 w-3" aria-hidden="true" /> : null}
            </button>

            <button type="button" onClick={() => onEdit(item)} className="min-w-0 flex-1 text-left">
              <span className="flex items-start gap-1.5">
                <span className={"mt-1 h-1.5 w-1.5 shrink-0 rounded-full " + subjectTone(item.subject_name)} aria-hidden="true" />
                <span className={"text-[11.5px] font-medium leading-snug " + (item.done ? "text-slate-500 line-through" : "text-ink")}>
                  {item.title || item.topic_title || item.subject_name}
                </span>
              </span>
              <span className="mt-0.5 block pl-3 text-[10px] text-slate-600">
                {item.minutes}m · {item.subject_name}
              </span>
            </button>
          </li>
        ))}

        {suggestions.map((s, i) => (
          <li
            key={`${s.topic_id}-${s.activity}-${i}`}
            className="rounded-md border border-dashed border-slate-400/80 bg-surface px-1.5 py-1.5"
          >
            <div className="flex items-start justify-between gap-1">
              <div className="min-w-0">
                <p className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-slate-600">
                  <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                  Suggested
                </p>
                <p className="mt-0.5 text-[11.5px] font-medium leading-snug text-ink">{s.topic_title}</p>
                <p className="text-[10px] text-slate-600">
                  {s.activity} · {s.minutes}m · {s.reason}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onAccept(s)}
                aria-label={`Add ${s.topic_title} to this day`}
                className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border border-slate-400 bg-card text-ink hover:bg-primary hover:border-ink"
              >
                <Plus className="h-3 w-3" aria-hidden="true" />
              </button>
            </div>
          </li>
        ))}

        {!items.length && !suggestions.length && (
          <li className="px-1 py-2 text-[10.5px] text-slate-500">Nothing planned</li>
        )}
      </ul>

      <div className="flex items-center justify-between px-2.5 py-1.5">
        <button
          type="button"
          onClick={() => onAdd()}
          className="flex items-center gap-1 text-[11px] font-semibold text-slate-600 hover:text-ink"
        >
          <Plus className="h-3 w-3" aria-hidden="true" />
          Add
        </button>
        {done ? <span className="text-[10px] font-medium text-slate-600">{done} done</span> : null}
      </div>
    </div>
  );
}