import { Link } from "@tanstack/react-router";
import { Check, ChevronRight } from "lucide-react";
import { ACTIVITY_HREF } from "@/lib/plan";
import { ACTIVITY_LABELS } from "@/lib/study";

export default function PlanTaskList({ items, onToggle, emptyMessage }) {
  if (!items || !items.length) {
    return (
      <p className="border border-dashed border-slate-300 bg-surface px-4 py-5 text-center text-[0.8125rem] text-slate-600">
        {emptyMessage || "Nothing scheduled yet."}
      </p>
    );
  }

  return (
    <ul className="divide-y divide-border border-y border-border">
      {items.map((item) => {
        const href = ACTIVITY_HREF[item.activity]
          ? ACTIVITY_HREF[item.activity](item.enrolment_id, item.topic_id)
          : null;

        return (
          <li key={item.id} className="flex items-start gap-3 py-3">
            <button
              type="button"
              onClick={() => onToggle && onToggle(item)}
              className={
                "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-sm border transition-colors " +
                (item.done ? "border-mastery bg-mastery text-white" : "border-slate-300 bg-card hover:border-slate-500")
              }
              aria-label={item.done ? "Mark as not done" : "Mark as done"}
              aria-pressed={!!item.done}
            >
              {item.done ? <Check className="h-3 w-3" aria-hidden="true" /> : null}
            </button>

            <div className="min-w-0 flex-1">
              <p className={"text-[0.8125rem] font-semibold " + (item.done ? "text-slate-400 line-through" : "text-ink")}>
                {item.title || item.topic_title}
              </p>
              <p className="mt-0.5 text-[11px] text-slate-500">
                {item.subject_name} · {ACTIVITY_LABELS[item.activity] || item.activity} · {item.minutes} min
              </p>
              {item.reason && <p className="mt-0.5 text-[11px] text-slate-400">{item.reason}</p>}
            </div>

            {href && (
              <Link
                to={href.to}
                params={href.params}
                search={href.search}
                className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-slate-400 hover:bg-surface hover:text-ink"
                aria-label="Open task"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}