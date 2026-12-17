import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ListSkeleton, LoadErrorState } from "@/components/app/Skeletons";
import ClassCard from "@/components/teacher/ClassCard";
import ClassesEmptyState from "@/components/teacher/ClassesEmptyState";
import CreateClassButton from "@/components/teacher/CreateClassButton";
import { listMyClasses } from "@/lib/class-fns";

export const Route = createFileRoute("/teacher/classes")({
  component: TeacherClasses,
});

/**
 * The classes this teacher owns.
 *
 * The list comes from `listMyClasses`, which resolves the caller on the server and
 * scopes the query to their own user id — the browser never touches TeacherClass or
 * ClassMembership directly. The `/teacher` layout above has already refused any
 * pending or suspended account, so this page only ever renders for an active teacher.
 */
function TeacherClasses() {
  const fetchClasses = useServerFn(listMyClasses);
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["teacher-classes"],
    queryFn: () => fetchClasses(),
    staleTime: 30_000,
  });

  const classes = data?.classes || [];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            My classes
          </p>
          <h1 className="mt-1 text-[1.5rem] font-semibold text-ink">Classes</h1>
          <p className="mt-1 max-w-xl text-[0.875rem] text-slate-600">
            The classes you own. Student numbers appear here as students join.
          </p>
        </div>
        <CreateClassButton />
      </div>

      {isLoading ? (
        <ListSkeleton label="Loading your classes" rows={3} />
      ) : isError ? (
        <LoadErrorState
          title="We could not load your classes"
          message="This is a problem reaching the server, not a problem with your account."
          onRetry={() => refetch()}
        />
      ) : classes.length === 0 ? (
        <ClassesEmptyState />
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {classes.map((klass) => (
            <li key={klass.id}>
              <ClassCard klass={klass} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}