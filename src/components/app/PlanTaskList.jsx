import { Link } from "@tanstack/react-router";
import { Check, ChevronRight } from "lucide-react";
import { ACTIVITY_HREF } from "@/lib/plan";
import { ACTIVITY_LABELS } from "@/lib/study";

export default function PlanTaskList({ items, onToggle, emptyMessage }) {
  if (!items || !items.length) {
    return (
      <p className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 text-center text-[0.8125rem] text-slate-600">
        {emptyMessage || "Nothing scheduled yet."}
      </p>
    );
  }

  return (
    <ul className="space-y-2">
      {items.map((item) => {
        const href = ACTIVITY_HREF[item.activity]
          ? ACTIVITY_HREF[item.activity](item.enrolment_id, item.topic_id)
          : null;

        return (
          <li
            key={item.id}
            className={
              "flex items-start gap-3 rounded-xl border p-3 transition-colors " +
              (item.done ? "border-slate-200 bg-slate-50" : "border-slate-200 bg-white hover:border-slate-300")
            }
          >
            <button
              type="button"
              onClick={() => onToggle && onToggle(item)}
              className={
                "relative mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border transition-colors after:absolute after:-inset-2.5 after:content-[''] " +
                (item.done ? "border-mastery bg-mastery text-white" : "border-slate-300 bg-white hover:border-slate-400")
              }
              aria-label={item.done ? "Mark as not done" : "Mark as done"}
              aria-pressed={!!item.done}
            >
              {item.done ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : null}
            </button>

            <div className="min-w-0 flex-1">
              <p className={"text-[0.8125rem] font-semibold " + (item.done ? "text-slate-500 line-through" : "text-slate-900")}>
                {item.topic_title}
              </p>
              <p className="mt-0.5 text-[12px] text-slate-600">
                {item.subject_name} · {ACTIVITY_LABELS[item.activity] || item.activity} · {item.minutes} min
              </p>
              {item.reason && <p className="mt-0.5 text-[12px] text-slate-500">{item.reason}</p>}
            </div>

            {href && (
              <Link
                to={href.to}
                params={href.params}
                search={href.search}
                className="relative mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 after:absolute after:-inset-1.5 after:content-[''] hover:bg-slate-100 hover:text-slate-700"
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