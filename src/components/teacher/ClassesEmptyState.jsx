import { BookOpen } from "lucide-react";
import CreateClassButton from "@/components/teacher/CreateClassButton";

/** Shown when the teacher owns no classes: a real empty state, not a placeholder. */
export default function ClassesEmptyState() {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-card p-8 text-center">
      <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-ink">
        <BookOpen className="h-5 w-5" aria-hidden="true" />
      </span>
      <h2 className="mt-3 text-[1.0625rem] font-semibold text-ink">No classes yet</h2>
      <p className="mx-auto mt-1.5 max-w-md text-[0.875rem] leading-relaxed text-slate-600">
        Classes you create will appear here, together with the students who join them.
      </p>
      <div className="mt-4 flex justify-center">
        <CreateClassButton label="Create your first class" />
      </div>
    </div>
  );
}