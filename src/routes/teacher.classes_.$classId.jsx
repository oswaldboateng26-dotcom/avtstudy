import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowLeft } from "lucide-react";
import { ListSkeleton, LoadErrorState } from "@/components/app/Skeletons";
import ArchiveClassButton from "@/components/teacher/ArchiveClassButton";
import ClassDetail from "@/components/teacher/ClassDetail";
import ClassNotFound from "@/components/teacher/ClassNotFound";
import ClassRoster from "@/components/teacher/ClassRoster";
import EditClassButton from "@/components/teacher/EditClassButton";
import JoinCodesSection from "@/components/teacher/JoinCodesSection";
import { listMyClasses } from "@/lib/class-fns";

export const Route = createFileRoute("/teacher/classes_/$classId")({
  component: TeacherClassDetail,
});

/**
 * One class, read from the teacher's own list.
 *
 * The class is looked up inside `listMyClasses`, which the server has already
 * scoped to this teacher — so a class id belonging to someone else is simply not
 * in the list and renders the same "not found" as an id that does not exist. The
 * browser never reads TeacherClass or ClassMembership.
 */
function TeacherClassDetail() {
  const { classId } = Route.useParams();
  const fetchClasses = useServerFn(listMyClasses);

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["teacher-classes"],
    queryFn: () => fetchClasses(),
    staleTime: 30_000,
  });

  const klass = (data?.classes || []).find((item) => item.id === classId) || null;

  return (
    <div className="space-y-6">
      <Link
        to="/teacher/classes"
        className="inline-flex items-center gap-1.5 text-[0.8125rem] font-medium text-slate-600 hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        All classes
      </Link>

      {isLoading ? (
        <ListSkeleton label="Loading this class" rows={2} />
      ) : isError ? (
        <LoadErrorState
          title="We could not load this class"
          message="This is a problem reaching the server, not a problem with your account."
          onRetry={() => refetch()}
        />
      ) : !klass ? (
        <ClassNotFound />
      ) : (
        <>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Class
              </p>
              <h1 className="mt-1 break-words text-[1.5rem] font-semibold text-ink">
                {klass.name || "Untitled class"}
              </h1>
              <p className="mt-1 text-[0.875rem] text-slate-600">
                {klass.subject_name || "No subject set"}
              </p>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row">
              <EditClassButton klass={klass} />
              {klass.status === "active" && <ArchiveClassButton klass={klass} />}
            </div>
          </div>

          <ClassDetail klass={klass} />

          <ClassRoster klass={klass} />

          <JoinCodesSection klass={klass} />
        </>
      )}
    </div>
  );
}