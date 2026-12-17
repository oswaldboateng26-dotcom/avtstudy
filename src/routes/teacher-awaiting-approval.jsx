import { createFileRoute, redirect } from "@tanstack/react-router";
import { requireSignedIn } from "@/components/auth/AuthGate";
import TeacherGateState from "@/components/teacher/TeacherGateState";
import { resolvePostLoginDestination } from "@/lib/teacher-fns";

/**
 * The screen a teacher whose account has not been activated lands on.
 *
 * The state is not assumed from the address: the loader asks the server, which
 * reads the stored profile, and anyone whose account is not pending is sent to
 * where they actually belong. The dashboard itself is never opened here.
 */
export const Route = createFileRoute("/teacher-awaiting-approval")({
  ssr: false,
  beforeLoad: requireSignedIn,
  loader: async () => {
    const outcome = await resolvePostLoginDestination();
    if (outcome.state !== "pending") throw redirect({ to: outcome.destination, replace: true });
    return outcome.state;
  },
  head: () => ({ meta: [{ title: "Teacher account awaiting approval | AVT Study" }] }),
  component: AwaitingApproval,
});

function AwaitingApproval() {
  return <TeacherGateState reason="pending" />;
}