import { createFileRoute } from "@tanstack/react-router";
import ComingSoon from "@/components/teacher/ComingSoon";

export const Route = createFileRoute("/teacher/classes")({
  component: () => (
    <div className="space-y-5">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          My classes
        </p>
        <h1 className="mt-1 text-[1.5rem] font-semibold text-ink">Classes</h1>
      </div>
      <ComingSoon
        title="Classes are not available yet"
        body="Creating a class, inviting students and joining with a code all arrive in the next phase, once the student consent model is agreed."
      />
    </div>
  ),
});