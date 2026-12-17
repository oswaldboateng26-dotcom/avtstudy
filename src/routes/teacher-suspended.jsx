import { createFileRoute, redirect } from "@tanstack/react-router";
import { requireSignedIn } from "@/components/auth/AuthGate";
import TeacherGateState from "@/components/teacher/TeacherGateState";
import { resolvePostLoginDestination } from "@/lib/teacher-fns";

/**
 * The screen a teacher whose account has been suspended lands on.
 *
 * As with the awaiting-approval screen, the loader asks the server for the stored
 * status and redirects anyone else, so the page cannot be used to claim a state
 * the account is not in.
 */
export const Route = createFileRoute("/teacher-suspended")({
  ssr: false,
  beforeLoad: requireSignedIn,
  loader: async () => {
    const outcome = await resolvePostLoginDestination();
    if (outcome.state !== "suspended") throw redirect({ to: outcome.destination, replace: true });
    return outcome.state;
  },
  head: () => ({ meta: [{ title: "Teacher account suspended | AVT Study" }] }),
  component: Suspended,
});

function Suspended() {
  return <TeacherGateState reason="suspended" />;
}