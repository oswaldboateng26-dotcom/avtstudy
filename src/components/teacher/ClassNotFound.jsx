import { Link } from "@tanstack/react-router";
import { BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * Shown for an id that is not in this teacher's own list — whether it never
 * existed or belongs to someone else. The wording is identical either way, so a
 * foreign class id cannot be used to discover that the class exists.
 */
export default function ClassNotFound() {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-card p-8 text-center">
      <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-ink">
        <BookOpen className="h-5 w-5" aria-hidden="true" />
      </span>
      <h2 className="mt-3 text-[1.0625rem] font-semibold text-ink">Class not found</h2>
      <p className="mx-auto mt-1.5 max-w-md text-[0.875rem] leading-relaxed text-slate-600">
        This class is not one of yours. It may have been removed, or the link may be wrong.
      </p>
      <Button asChild variant="outline" className="mt-4 h-10 rounded-md">
        <Link to="/teacher/classes">Back to your classes</Link>
      </Button>
    </div>
  );
}