import { createFileRoute } from "@tanstack/react-router";
import ComingSoon from "@/components/teacher/ComingSoon";

export const Route = createFileRoute("/teacher/students")({
  component: () => (
    <div className="space-y-5">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          Students
        </p>
        <h1 className="mt-1 text-[1.5rem] font-semibold text-ink">Students</h1>
      </div>
      <ComingSoon
        title="Student progress is not available yet"
        body="No student records are shown to teachers until class membership and the data-sharing consent model are in place."
      />
    </div>
  ),
});