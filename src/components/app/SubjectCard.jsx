import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { QualificationPill, SpecPill } from "@/components/app/Badges";
import ProgressBar from "@/components/app/ProgressBar";

export default function SubjectCard({ enrolment, stats }) {
  const percent = stats?.percent || 0;
  return (
    <Link
      to="/subjects/$enrolmentId"
      params={{ enrolmentId: enrolment.id }}
      className="card-lift flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="truncate text-[1.0625rem] font-semibold text-slate-900">{enrolment.subject_name}</h3>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            <QualificationPill type={enrolment.qualification_type} />
            <SpecPill board={enrolment.awarding_body} code={enrolment.spec_code} />
          </div>
        </div>
        <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
      </div>

      {enrolment.occupational_specialism && (
        <p className="mt-2 text-[11.5px] text-slate-500">Specialism: {enrolment.occupational_specialism}</p>
      )}

      <div className="mt-auto pt-4">
        <div className="flex items-baseline justify-between">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Topics studied</p>
          <p className="text-[0.8125rem] font-semibold text-slate-900">{percent}%</p>
        </div>
        <ProgressBar value={percent} tone="bg-action" className="mt-1.5" />
        <p className="mt-2 text-[11.5px] text-slate-500">
          {stats?.studied || 0} of {stats?.total || 0} topics started · {stats?.remaining || 0} remaining
        </p>
      </div>
    </Link>
  );
}