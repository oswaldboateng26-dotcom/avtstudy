import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowLeft } from "lucide-react";
import { ListSkeleton, LoadErrorState } from "@/components/app/Skeletons";
import StudentProgressSummary from "@/components/teacher/StudentProgressSummary";
import StudentTopicProgress from "@/components/teacher/StudentTopicProgress";
import { getMemberProgress } from "@/lib/class-fns";
import { formatJoinedDate } from "@/lib/rosterDisplay";
import {
  hasRecordedProgress,
  isProgressDenied,
  progressErrorMessage,
} from "@/lib/progressDisplay";

/**
 * One student's progress, read only through `getMemberProgress`.
 *
 * That function re-checks active teacher status, class ownership, an active
 * membership and recorded consent on every request, so a student who has left or
 * been removed is a 404 here the moment it happens. Nothing in this component
 * reads StudentProfile, TopicProgress or any other student entity.
 */
export default function StudentProgressView({ classId, studentId }) {
  const fetchProgress = useServerFn(getMemberProgress);

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["teacher-member-progress", classId, studentId],
    queryFn: () => fetchProgress({ data: { class_id: classId, student_user_id: studentId } }),
    staleTime: 15_000,
  });

  const back = (
    <Link
      to="/teacher/classes/$classId"
      params={{ classId }}
      className="inline-flex items-center gap-1.5 text-[0.8125rem] font-medium text-slate-600 hover:text-ink"
    >
      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
      Back to the class
    </Link>
  );

  if (isLoading) {
    return (
      <div className="space-y-6">
        {back}
        <ListSkeleton label="Loading this student's progress" rows={3} />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="space-y-6">
        {back}
        {isProgressDenied(error) ? (
          <LoadErrorState title="Progress not available" message={progressErrorMessage(error)} />
        ) : (
          <LoadErrorState
            title="We could not load this progress"
            message={progressErrorMessage(error)}
            onRetry={() => refetch()}
          />
        )}
      </div>
    );
  }

  const student = data?.student || {};
  const summary = data?.summary || {};
  const topics = data?.topics || [];
  const name = student.display_name || "This student";

  return (
    <div className="space-y-6">
      {back}

      <div>
        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Student</p>
        <h1 className="mt-1 break-words text-[1.5rem] font-semibold text-ink">{name}</h1>
        <p className="mt-1 text-[0.875rem] text-slate-600">
          Joined {formatJoinedDate(student.joined_date)}
        </p>
      </div>

      {hasRecordedProgress(summary, topics) ? (
        <>
          <StudentProgressSummary summary={summary} topics={topics} />
          <StudentTopicProgress topics={topics} />
        </>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 px-4 py-10 text-center">
          <p className="text-[0.9375rem] font-medium text-ink">No progress recorded yet</p>
          <p className="mx-auto mt-1 max-w-sm text-[0.875rem] leading-relaxed text-slate-600">
            {name} has joined the class but has not studied anything yet. Their progress will
            appear here once they start.
          </p>
        </div>
      )}

      <p className="text-[11.5px] leading-relaxed text-slate-500">
        This is the progress {name} agreed to share: topics studied, practice question accuracy
        and the last time they studied.
      </p>
    </div>
  );
}