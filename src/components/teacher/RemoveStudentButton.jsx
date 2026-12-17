import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { removeClassMember } from "@/lib/class-fns";
import { rosterErrorMessage } from "@/lib/rosterDisplay";

/**
 * Removal asks first: it ends the teacher's access to that student's progress
 * immediately, and the student cannot rejoin with a code.
 */
export default function RemoveStudentButton({ classId, studentUserId, displayName }) {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");

  const remove = useServerFn(removeClassMember);
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: () => remove({ data: { class_id: classId, student_user_id: studentUserId } }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["teacher-roster", classId] });
      queryClient.invalidateQueries({ queryKey: ["teacher-classes"] });
      toast.success(`${displayName} was removed from the class.`);
      setOpen(false);
    },
    onError: (failure) => setError(rosterErrorMessage(failure)),
  });

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (!next) setError("");
      }}
    >
      <DialogTrigger asChild>
        <Button variant="outline" className="h-9 shrink-0 rounded-md text-[0.8125rem]">
          Remove
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Remove {displayName}?</DialogTitle>
          <DialogDescription>
            You will lose access to their progress straight away, and they cannot rejoin this
            class with a code. Their own study data stays with their account.
          </DialogDescription>
        </DialogHeader>

        {error && (
          <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-[0.8125rem] text-red-700">
            {error}
          </p>
        )}

        <DialogFooter className="flex-col-reverse gap-2 sm:flex-row">
          <Button
            type="button"
            variant="outline"
            onClick={() => setOpen(false)}
            disabled={mutation.isPending}
            className="h-11 rounded-md sm:h-10"
          >
            Cancel
          </Button>
          <Button
            type="button"
            onClick={() => {
              setError("");
              mutation.mutate();
            }}
            disabled={mutation.isPending}
            className="h-11 rounded-md sm:h-10"
          >
            {mutation.isPending ? "Removing…" : "Remove student"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}