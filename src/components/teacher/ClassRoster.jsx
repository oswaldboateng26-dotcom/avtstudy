import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { LoadErrorState, SkeletonBlock } from "@/components/app/Skeletons";
import RosterRow from "@/components/teacher/RosterRow";
import { listClassMembers } from "@/lib/class-fns";
import { isAccessDenied, rosterErrorMessage } from "@/lib/rosterDisplay";

/**
 * The class roster.
 *
 * Every row comes from `listClassMembers`, which checks teacher status, class
 * ownership, active membership and recorded consent on the server before it
 * returns anything. The browser never reads StudentProfile or ClassMembership.
 */
export default function ClassRoster({ klass }) {
  const fetchMembers = useServerFn(listClassMembers);

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["teacher-roster", klass.id],
    queryFn: () => fetchMembers({ data: { class_id: klass.id } }),
    staleTime: 15_000,
  });

  const members = data?.members || [];

  return (
    <section className="rounded-2xl border border-slate-200 bg-card p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-[0.9375rem] font-semibold text-ink">Students</h2>
          <p className="mt-1 max-w-md text-[0.8125rem] leading-relaxed text-slate-600">
            Students appear here once they join with a code and agree to share their progress
            with you.
          </p>
        </div>
        {!isLoading && !isError && members.length > 0 && (
          <span className="shrink-0 rounded-full bg-secondary px-2.5 py-1 text-[11px] font-semibold text-slate-700">
            {members.length}
          </span>
        )}
      </div>

      {isLoading ? (
        <div role="status" aria-busy="true" className="mt-4 space-y-2">
          <span className="sr-only">Loading the class roster</span>
          <SkeletonBlock className="h-16 w-full rounded-xl" />
          <SkeletonBlock className="h-16 w-full rounded-xl" />
        </div>
      ) : isError && isAccessDenied(error) ? (
        <div className="mt-4">
          <LoadErrorState title="You cannot open this roster" message={rosterErrorMessage(error)} />
        </div>
      ) : isError ? (
        <div className="mt-4">
          <LoadErrorState
            title="We could not load the roster"
            message={rosterErrorMessage(error)}
            onRetry={() => refetch()}
          />
        </div>
      ) : members.length === 0 ? (
        <div className="mt-4 rounded-xl border border-dashed border-slate-300 px-4 py-6 text-center">
          <p className="text-[0.875rem] font-medium text-ink">Nobody has joined yet</p>
          <p className="mx-auto mt-1 max-w-sm text-[0.8125rem] leading-relaxed text-slate-600">
            Generate a join code below and share it with your students. They will appear here
            once they join.
          </p>
        </div>
      ) : (
        <ul className="mt-4 space-y-2">
          {members.map((member) => (
            <RosterRow key={member.student_user_id} member={member} classId={klass.id} />
          ))}
        </ul>
      )}
    </section>
  );
}