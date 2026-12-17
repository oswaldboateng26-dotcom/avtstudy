import { createFileRoute } from "@tanstack/react-router";
import ComingSoon from "@/components/teacher/ComingSoon";

export const Route = createFileRoute("/teacher/assignments")({
  component: () => (
    <div className="space-y-5">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          Assignments
        </p>
        <h1 className="mt-1 text-[1.5rem] font-semibold text-ink">Assignments</h1>
      </div>
      <ComingSoon
        title="Assignments are not available yet"
        body="Setting work for a class needs classes first. This section opens once classes and student membership are live."
      />
    </div>
  ),
});