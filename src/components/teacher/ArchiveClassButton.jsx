import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Archive } from "lucide-react";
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
import { updateClass } from "@/lib/class-fns";
import { updateClassErrorMessage } from "@/lib/classForm";

/**
 * Archiving is a status change, not a deletion: the class keeps its memberships
 * and history and simply stops being open. It always asks first.
 */
export default function ArchiveClassButton({ klass }) {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");

  const archive = useServerFn(updateClass);
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: () => archive({ data: { class_id: klass.id, status: "archived" } }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["teacher-classes"] });
      toast.success("Class archived.");
      setOpen(false);
    },
    onError: (failure) => setError(updateClassErrorMessage(failure)),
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
        <Button variant="outline" className="h-10 w-full gap-1.5 rounded-md sm:w-auto">
          <Archive className="h-4 w-4" aria-hidden="true" />
          Archive class
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Archive this class?</DialogTitle>
          <DialogDescription>
            {klass.name || "This class"} will stop being open to students. Its history stays
            intact, and you can still see it in your list.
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
            {mutation.isPending ? "Archiving…" : "Archive class"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}