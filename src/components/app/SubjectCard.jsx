import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { QualificationPill, SpecPill } from "@/components/app/Badges";
import ProgressBar from "@/components/app/ProgressBar";

export default function SubjectCard({ enrolment, stats }) {
  const percent = stats?.percent || 0;
  return (
    <Link
      to="/subjects/$enrolmentId"
      params={{ enrolmentId: enrolment.id }}
      className="group flex flex-col border border-border bg-card p-5 transition-colors hover:border-slate-400"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="font-display text-[1.0625rem] font-semibold leading-snug text-ink">{enrolment.subject_name}</h3>
          <div className="mt-2 flex flex-wrap gap-1.5">
            <QualificationPill type={enrolment.qualification_type} />
            <SpecPill board={enrolment.awarding_body} code={enrolment.spec_code} />
          </div>
        </div>
        <ArrowUpRight
          className="mt-0.5 h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-ink"
          aria-hidden="true"
        />
      </div>

      {enrolment.occupational_specialism && (
        <p className="mt-2.5 text-[11.5px] leading-snug text-slate-500">{enrolment.occupational_specialism}</p>
      )}

      <div className="mt-auto pt-5">
        <div className="flex items-baseline justify-between">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-slate-500">Topics studied</p>
          <p className="text-[0.8125rem] font-semibold text-ink">{percent}%</p>
        </div>
        <ProgressBar value={percent} className="mt-2" />
        <p className="mt-2 text-[11.5px] text-slate-500">
          {stats?.studied || 0} of {stats?.total || 0} started · {stats?.remaining || 0} remaining
        </p>
      </div>
    </Link>
  );
}