import { createFileRoute, redirect } from "@tanstack/react-router";
import { requireSignedIn } from "@/components/auth/AuthGate";
import { ListSkeleton } from "@/components/app/Skeletons";
import { resolvePostLoginDestination } from "@/lib/teacher-fns";

/**
 * The landing point of a sign-in that carried no destination of its own.
 *
 * The default after logging in used to be /dashboard for everyone, which left a
 * teacher on the student dashboard with no way back to their own. The decision is
 * made here, on the server (resolvePostLoginDestination), from the stored account:
 * an active teacher reaches /teacher, a pending or suspended one reaches the screen
 * that says so, and a student keeps /dashboard. An explicit ?returnTo= never passes
 * through this route, so an intentional destination is preserved.
 */
export const Route = createFileRoute("/post-login")({
  ssr: false,
  beforeLoad: async (options) => {
    await requireSignedIn(options);
    const { destination } = await resolvePostLoginDestination();
    throw redirect({ to: destination, replace: true });
  },
  component: PostLogin,
});

function PostLogin() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-10">
      <ListSkeleton label="Finishing sign-in" rows={2} />
    </div>
  );
}