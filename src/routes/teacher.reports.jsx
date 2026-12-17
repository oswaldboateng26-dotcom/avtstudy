import { createFileRoute } from "@tanstack/react-router";
import ComingSoon from "@/components/teacher/ComingSoon";

export const Route = createFileRoute("/teacher/reports")({
  component: () => (
    <div className="space-y-5">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Reports</p>
        <h1 className="mt-1 text-[1.5rem] font-semibold text-ink">Reports</h1>
      </div>
      <ComingSoon
        title="Reports are not available yet"
        body="Class analytics and progress reports appear once classes exist and students have joined them."
      />
    </div>
  ),
});