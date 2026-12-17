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
import { revokeJoinCode } from "@/lib/class-fns";
import { joinCodeErrorMessage } from "@/lib/joinCodeDisplay";

/**
 * Revoking asks first, because a revoked code stops working immediately for every
 * student who has not used it yet.
 */
export default function RevokeJoinCodeButton({ codeId, classId }) {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");

  const revoke = useServerFn(revokeJoinCode);
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: () => revoke({ data: { code_id: codeId } }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["teacher-join-codes", classId] });
      toast.success("Join code revoked.");
      setOpen(false);
    },
    onError: (failure) => setError(joinCodeErrorMessage(failure)),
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
          Revoke
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Revoke this code?</DialogTitle>
          <DialogDescription>
            Anyone who has not used it yet will not be able to join with it. Codes already
            used are unaffected.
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
            {mutation.isPending ? "Revoking…" : "Revoke code"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}