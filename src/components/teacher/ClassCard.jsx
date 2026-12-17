import { Link } from "@tanstack/react-router";
import { Users } from "lucide-react";

const STATUS_STYLES = {
  active: "bg-emerald-50 text-emerald-900 ring-emerald-200",
  archived: "bg-slate-100 text-slate-700 ring-slate-200",
};

const STATUS_LABELS = { active: "Active", archived: "Archived" };

/**
 * One class, exactly as the server projected it. The whole card is the link, so
 * there is no second control inside it to compete with.
 */
export default function ClassCard({ klass }) {
  const status = klass.status || "active";
  const count = klass.member_count || 0;

  return (
    <Link
      to="/teacher/classes/$classId"
      params={{ classId: klass.id }}
      className="card-lift block h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <article className="h-full rounded-2xl border border-slate-200 bg-card p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 className="truncate text-[1.0625rem] font-semibold text-ink">
              {klass.name || "Untitled class"}
            </h2>
            <p className="mt-1 truncate text-[0.8125rem] text-slate-600">
              {klass.subject_name || "No subject set"}
            </p>
          </div>
          <span
            className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ${
              STATUS_STYLES[status] || STATUS_STYLES.active
            }`}
          >
            {STATUS_LABELS[status] || "Active"}
          </span>
        </div>

        <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-3">
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Year group
            </dt>
            <dd className="mt-0.5 text-[0.875rem] text-slate-800">{klass.year_group || "Not set"}</dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Students
            </dt>
            <dd className="mt-0.5 flex items-center gap-1.5 text-[0.875rem] text-slate-800">
              <Users className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
              {count === 0 ? "None yet" : `${count} student${count === 1 ? "" : "s"}`}
            </dd>
          </div>
        </dl>
      </article>
    </Link>
  );
}