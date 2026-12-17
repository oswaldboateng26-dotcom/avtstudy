import { Building2, GraduationCap, UserRound } from "lucide-react";

/**
 * The facts a student needs to recognise an invitation before agreeing to
 * anything: which class, which subject, which teacher and which institution.
 * Only the fields the server chose to send are shown.
 */
export default function ClassIdentity({ klass, teacherName, institutionName }) {
  const rows = [
    klass?.subject_name && { icon: GraduationCap, label: "Subject", value: klass.subject_name },
    teacherName && { icon: UserRound, label: "Teacher", value: teacherName },
    institutionName && { icon: Building2, label: "Institution", value: institutionName },
  ].filter(Boolean);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5">
      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">You are joining</p>
      <h2 className="mt-1 text-[1.25rem] font-semibold text-ink">{klass?.name || "This class"}</h2>

      {rows.length > 0 && (
        <dl className="mt-3 space-y-2">
          {rows.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-start gap-2">
              <Icon className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">{label}</dt>
                <dd className="text-[0.875rem] text-slate-800">{value}</dd>
              </div>
            </div>
          ))}
        </dl>
      )}
    </section>
  );
}