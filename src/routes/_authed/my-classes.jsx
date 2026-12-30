import { createFileRoute, Link } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Users } from "lucide-react";
import { toast } from "sonner";
import { getMyClasses, leaveClass } from "@/lib/class-fns";
import { ListSkeleton, LoadErrorState } from "@/components/app/Skeletons";
import EmptyState from "@/components/app/EmptyState";
import MyClassCard from "@/components/app/class/MyClassCard";

export const Route = createFileRoute("/_authed/my-classes")({
  component: MyClassesPage,
});

/**
 * The classes this student is in.
 *
 * The list comes from `getMyClasses`, which resolves the caller on the server, so
 * the browser never reads ClassMembership directly. Leaving sets the membership
 * to left on the server, which is what ends the teacher's access on their next read.
 */
function MyClassesPage() {
  const fetchClasses = useServerFn(getMyClasses);
  const leave = useServerFn(leaveClass);
  const queryClient = useQueryClient();

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["my-classes"],
    queryFn: () => fetchClasses(),
    staleTime: 15_000,
  });

  const mutation = useMutation({
    mutationFn: (classId) => leave({ data: { class_id: classId } }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-classes"] });
      toast.success("You have left the class.");
    },
    onError: () => toast.error("We could not update that just now. Please try again."),
  });

  const classes = data?.classes || [];

  return (
    <div className="mx-auto w-full max-w-2xl space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Classes</p>
          <h1 className="mt-1 text-[1.5rem] font-semibold text-ink">My classes</h1>
          <p className="mt-1 text-[0.875rem] leading-relaxed text-slate-600">
            The classes you have joined, and the teacher who can see your progress in each one.
          </p>
        </div>
        <Link
          to="/join-class"
          className="inline-flex h-10 items-center justify-center rounded-md bg-action px-5 text-[0.8125rem] font-semibold text-action-foreground hover:bg-action/90"
        >
          Join a class
        </Link>
      </div>

      {isLoading ? (
        <ListSkeleton label="Loading your classes" rows={2} />
      ) : isError ? (
        <LoadErrorState
          title="We could not load your classes"
          message="Your classes are still there. Try again in a moment."
          onRetry={refetch}
        />
      ) : classes.length === 0 ? (
        <EmptyState
          icon={Users}
          title="You are not in a class yet"
          body="Your teacher will give you an eight-character code. Enter it to join, and you will see exactly what is shared before anything is saved."
          actionLabel="Join a class"
          actionTo="/join-class"
        />
      ) : (
        <div className="space-y-3">
          {classes.map((klass) => (
            <MyClassCard
              key={klass.class_id}
              klass={klass}
              leaving={mutation.isPending && mutation.variables === klass.class_id}
              onLeave={() => mutation.mutate(klass.class_id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}