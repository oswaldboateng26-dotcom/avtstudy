import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Key } from "lucide-react";
import { Button } from "@/components/ui/button";
import { createJoinCode } from "@/lib/class-fns";
import { joinCodeErrorMessage } from "@/lib/joinCodeDisplay";

/**
 * Generates a code with the server's own defaults (14 days, 60 uses). The result
 * is handed straight to the parent so the plaintext can be shown once; this
 * component keeps no copy of it.
 */
export default function GenerateJoinCodeButton({ classId, onCreated, disabled }) {
  const generate = useServerFn(createJoinCode);
  const queryClient = useQueryClient();
  const [error, setError] = useState("");

  const mutation = useMutation({
    mutationFn: () => generate({ data: { class_id: classId } }),
    onSuccess: (result) => {
      queryClient.invalidateQueries({ queryKey: ["teacher-join-codes", classId] });
      setError("");
      onCreated(result);
    },
    onError: (failure) => setError(joinCodeErrorMessage(failure)),
  });

  return (
    <div className="sm:text-right">
      <Button
        type="button"
        onClick={() => {
          setError("");
          mutation.mutate();
        }}
        disabled={disabled || mutation.isPending}
        className="h-10 w-full gap-1.5 rounded-md sm:w-auto"
      >
        <Key className="h-4 w-4" aria-hidden="true" />
        {mutation.isPending ? "Generating…" : "Generate code"}
      </Button>

      {disabled && (
        <p className="mt-1.5 text-[11.5px] text-slate-500">
          Archived classes cannot be joined.
        </p>
      )}

      {error && (
        <p
          role="alert"
          className="mt-2 rounded-lg bg-red-50 px-3 py-2 text-left text-[0.8125rem] text-red-700"
        >
          {error}
        </p>
      )}
    </div>
  );
}