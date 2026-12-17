import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { LoadErrorState, SkeletonBlock } from "@/components/app/Skeletons";
import GenerateJoinCodeButton from "@/components/teacher/GenerateJoinCodeButton";
import JoinCodePlaintext from "@/components/teacher/JoinCodePlaintext";
import JoinCodeRow from "@/components/teacher/JoinCodeRow";
import { listJoinCodes } from "@/lib/class-fns";

/**
 * The class's join codes.
 *
 * The list comes from `listJoinCodes`, which checks ownership on the server and
 * projects each code without its hash. The freshly created code is held in this
 * component's state only, so it disappears as soon as the page is left.
 */
export default function JoinCodesSection({ klass }) {
  const fetchCodes = useServerFn(listJoinCodes);
  const [fresh, setFresh] = useState(null);

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["teacher-join-codes", klass.id],
    queryFn: () => fetchCodes({ data: { class_id: klass.id } }),
    staleTime: 15_000,
  });

  const codes = data?.codes || [];

  return (
    <section className="rounded-2xl border border-slate-200 bg-card p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-[0.9375rem] font-semibold text-ink">Join codes</h2>
          <p className="mt-1 max-w-md text-[0.8125rem] leading-relaxed text-slate-600">
            A code lets a student join this class. Each one works a set number of times and
            expires on its own.
          </p>
        </div>
        <GenerateJoinCodeButton
          classId={klass.id}
          onCreated={setFresh}
          disabled={klass.status !== "active"}
        />
      </div>

      {fresh && <JoinCodePlaintext result={fresh} onDismiss={() => setFresh(null)} />}

      {isLoading ? (
        <div role="status" aria-busy="true" className="mt-4 space-y-2">
          <span className="sr-only">Loading join codes</span>
          <SkeletonBlock className="h-14 w-full rounded-xl" />
          <SkeletonBlock className="h-14 w-full rounded-xl" />
        </div>
      ) : isError ? (
        <div className="mt-4">
          <LoadErrorState
            title="We could not load the join codes"
            message="This is a problem reaching the server, not a problem with your account."
            onRetry={() => refetch()}
          />
        </div>
      ) : codes.length === 0 ? (
        <p className="mt-4 rounded-xl border border-dashed border-slate-300 px-4 py-6 text-center text-[0.875rem] text-slate-600">
          No join codes yet. Generate one when you are ready to invite students.
        </p>
      ) : (
        <ul className="mt-4 space-y-2">
          {codes.map((code) => (
            <JoinCodeRow key={code.id} code={code} classId={klass.id} />
          ))}
        </ul>
      )}
    </section>
  );
}