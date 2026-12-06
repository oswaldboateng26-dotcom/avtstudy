import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { Loader2, Lock } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { isSpecSelectable } from "@/lib/catalogue";
import { Button } from "@/components/ui/button";

/**
 * Blocks a topic or lesson belonging to a course that is not open in the beta,
 * including when the URL is typed directly. Course records, lessons and the
 * student's existing progress are left untouched.
 */
export default function CourseGate({ topicId, children }) {
  const { data, isLoading } = useQuery({
    queryKey: ["course-gate", topicId],
    queryFn: async () => {
      const topic = await base44.entities.Topic.get(topicId);
      const spec = await base44.entities.Specification.get(topic.specification_id);
      return { topic, spec };
    },
  });

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center text-slate-500">
        <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
      </div>
    );
  }

  if (!data || isSpecSelectable(data.spec)) return children;

  return (
    <div className="mx-auto max-w-xl py-10">
      <div className="rounded-2xl border border-border bg-card p-7 text-center">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-primary/20 text-ink">
          <Lock className="h-5 w-5" aria-hidden="true" />
        </span>
        <h1 className="mt-4 font-display text-[1.25rem] font-semibold tracking-[-0.02em] text-ink">This course is coming soon</h1>
        <p className="mt-2 text-[0.875rem] leading-relaxed text-slate-600">
          {data.spec?.subject_name || data.topic?.title} is not part of the current beta. Management and Administration is
          the T Level course open right now — everything else is still being written.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <Button asChild>
            <Link to="/dashboard">Go to my dashboard</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/qualifications/t-level">See what is coming</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}