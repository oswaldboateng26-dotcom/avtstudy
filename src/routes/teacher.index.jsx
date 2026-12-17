import { createFileRoute, Link } from "@tanstack/react-router";
import { Building2, CheckCircle2, Clock } from "lucide-react";
import { useTeacher } from "@/components/teacher/TeacherContext";
import TeacherStatusBadge from "@/components/teacher/TeacherStatusBadge";

export const Route = createFileRoute("/teacher/")({
  component: TeacherOverview,
});

/**
 * What the teacher can see in Phase 1: their own account. No class counts, no
 * student numbers and no performance figures, because none of those exist yet and
 * an invented placeholder would be worse than an empty one.
 */
function TeacherOverview() {
  const { profile, institution } = useTeacher();

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Overview</p>
        <h1 className="mt-1 text-[1.5rem] font-semibold text-ink">
          Welcome{profile?.display_name ? `, ${profile.display_name}` : ""}
        </h1>
        <p className="mt-1 text-[0.875rem] text-slate-600">
          Your teacher account is active. Class tools arrive in the next phase.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-card p-5">
          <h2 className="flex items-center gap-2 text-[0.9375rem] font-semibold text-ink">
            <Building2 className="h-4 w-4 text-slate-400" aria-hidden="true" />
            Your institution
          </h2>
          <p className="mt-2 text-[0.9375rem] font-medium text-slate-800">
            {institution?.name || "Not set"}
          </p>
          {profile?.department && (
            <p className="mt-0.5 text-[0.8125rem] text-slate-600">{profile.department}</p>
          )}
          <p className="mt-3 text-[11.5px] leading-relaxed text-slate-500">
            Only an AVT Study administrator can change your institution.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-card p-5">
          <h2 className="flex items-center gap-2 text-[0.9375rem] font-semibold text-ink">
            <CheckCircle2 className="h-4 w-4 text-slate-400" aria-hidden="true" />
            Account status
          </h2>
          <div className="mt-2">
            <TeacherStatusBadge status={profile?.status} />
          </div>
          <p className="mt-3 text-[11.5px] leading-relaxed text-slate-500">
            A suspended or pending account cannot open the teacher dashboard.
          </p>
          <Link
            to="/teacher/settings"
            className="mt-3 inline-block text-[11.5px] font-semibold text-primary hover:underline"
          >
            Open account settings
          </Link>
        </section>
      </div>

      <section className="rounded-2xl border border-slate-200 bg-card p-5">
        <h2 className="flex items-center gap-2 text-[0.9375rem] font-semibold text-ink">
          <Clock className="h-4 w-4 text-slate-400" aria-hidden="true" />
          What is available now
        </h2>
        <ul className="mt-3 space-y-2 text-[0.875rem] text-slate-700">
          <li className="flex items-start gap-2">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-mastery" aria-hidden="true" />
            Your teacher account, institution and status.
          </li>
          <li className="flex items-start gap-2">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" aria-hidden="true" />
            Classes, students, assignments and reports are being built and are not available yet.
          </li>
        </ul>
      </section>
    </div>
  );
}