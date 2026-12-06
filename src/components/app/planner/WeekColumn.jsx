import { Check, Plus } from "lucide-react";

const TONES = ["bg-primary", "bg-deadline", "bg-mastery", "bg-slate-500"];

/** A stable colour per subject, so the week reads at a glance. */
export function subjectTone(subjectName) {
  const name = subjectName || "";
  let hash = 0;
  for (let i = 0; i < name.length; i += 1) hash += name.charCodeAt(i);
  return TONES[hash % TONES.length];
}

export default function WeekColumn({ label, dayNumber, isToday, items, onToggle, onEdit, onAdd }) {
  const total = items.reduce((sum, item) => sum + (item.minutes || 0), 0);
  const done = items.filter((item) => item.done).length;

  return (
    <div
      className={
        "flex min-h-[9rem] flex-col rounded-lg border " +
        (isToday ? "border-slate-400 bg-white" : "border-border bg-card")
      }
    >
      <div
        className={
          "flex items-baseline justify-between gap-2 border-b border-border px-2.5 py-2 " +
          (isToday ? "bg-primary/25" : "")
        }
      >
        <div>
          <p className="text-[0.625rem] font-semibold uppercase tracking-wider text-slate-500">{label}</p>
          <p className="text-[0.9375rem] font-semibold leading-tight text-ink">{dayNumber}</p>
        </div>
        <span className="text-[10.5px] font-medium text-slate-500">
          {total ? total + "m" : "free"}
          {done ? " · " + done + " done" : ""}
        </span>
      </div>

      <ul className="flex-1 space-y-1.5 p-1.5">
        {items.map((item) => (
          <li key={item.id} className="flex items-start gap-1.5 rounded-md border border-border bg-white p-1.5">
            <button
              type="button"
              onClick={() => onToggle(item)}
              aria-label={item.done ? "Mark as not done" : "Mark as done"}
              aria-pressed={Boolean(item.done)}
              className={
                "mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border " +
                (item.done ? "border-mastery bg-mastery text-white" : "border-slate-300 bg-white")
              }
            >
              {item.done ? <Check className="h-3 w-3" aria-hidden="true" /> : null}
            </button>

            <button type="button" onClick={() => onEdit(item)} className="min-w-0 flex-1 text-left">
              <span className="flex items-start gap-1.5">
                <span className={"mt-1 h-1.5 w-1.5 shrink-0 rounded-full " + subjectTone(item.subject_name)} aria-hidden="true" />
                <span
                  className={
                    "text-[11.5px] font-medium leading-snug " +
                    (item.done ? "text-slate-500 line-through" : "text-ink")
                  }
                >
                  {item.title || item.topic_title || item.subject_name}
                </span>
              </span>
              <span className="mt-0.5 block pl-3 text-[10px] text-slate-500">
                {item.minutes}m · {item.subject_name}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={() => onAdd()}
        className="flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-semibold text-slate-500 hover:text-ink"
      >
        <Plus className="h-3 w-3" aria-hidden="true" />
        Add
      </button>
    </div>
  );
}