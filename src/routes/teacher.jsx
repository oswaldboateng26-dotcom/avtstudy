import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { AuthGateError, requireSignedIn } from "@/components/auth/AuthGate";
import { ListSkeleton, LoadErrorState } from "@/components/app/Skeletons";
import TeacherGateState from "@/components/teacher/TeacherGateState";
import TeacherShell from "@/components/teacher/TeacherShell";
import { TeacherProvider } from "@/components/teacher/TeacherContext";
import { getTeacherContext } from "@/lib/teacher-fns";

export const Route = createFileRoute("/teacher")({
  // The account is personal, so the page renders in the browser only and the
  // signed-in gate resolves before any child route runs.
  ssr: false,
  beforeLoad: requireSignedIn,
  errorComponent: AuthGateError,
  head: () => ({ meta: [{ title: "Teacher dashboard | AVT Study" }] }),
  component: TeacherLayout,
});

/**
 * The gate for every teacher screen.
 *
 * The decision comes from the server: `getTeacherContext` verifies the caller and
 * reads their own profile, so the status shown here is the stored status, not
 * anything the browser supplied. Nothing under this route renders unless the
 * server reported an active account.
 */
function TeacherLayout() {
  const fetchContext = useServerFn(getTeacherContext);
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["teacher-context"],
    queryFn: () => fetchContext(),
    staleTime: 60_000,
  });

  if (isLoading) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-10">
        <ListSkeleton label="Checking your teacher account" rows={2} />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="mx-auto max-w-xl px-5 py-10">
        <LoadErrorState
          title="We could not check your teacher account"
          message="This is a problem reaching the server, not a problem with your account."
          onRetry={() => refetch()}
        />
      </div>
    );
  }

  if (!data?.access?.allowed) {
    return (
      <TeacherGateState
        reason={data?.access?.reason || "no_profile"}
        displayName={data?.profile?.display_name}
      />
    );
  }

  return (
    <TeacherProvider value={data}>
      <TeacherShell />
    </TeacherProvider>
  );
}