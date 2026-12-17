import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { updateClass } from "@/lib/class-fns";
import {
  CLASS_NAME_MAX,
  SUBJECT_MAX,
  YEAR_GROUP_MAX,
  updateClassErrorMessage,
  updateClassPayload,
  updateClassProblems,
} from "@/lib/classForm";

const FIELDS = [
  { name: "name", label: "Class name", placeholder: "e.g. Group A", maxLength: CLASS_NAME_MAX },
  {
    name: "subject_name",
    label: "Qualification or subject",
    placeholder: "e.g. Management and Administration",
    maxLength: SUBJECT_MAX,
    optional: true,
  },
  {
    name: "year_group",
    label: "Year group",
    placeholder: "e.g. Year 12",
    maxLength: YEAR_GROUP_MAX,
    optional: true,
  },
];

/**
 * Editing a class. Saves through `updateClass`, which re-checks ownership on the
 * server, so a class id the teacher does not own cannot be written to from here.
 */
export default function EditClassForm({ klass, onSaved, onCancel }) {
  const save = useServerFn(updateClass);
  const queryClient = useQueryClient();

  const [values, setValues] = useState({
    name: klass.name || "",
    subject_name: klass.subject_name || "",
    year_group: klass.year_group || "",
  });
  const [problems, setProblems] = useState({});
  const [error, setError] = useState("");

  const mutation = useMutation({
    mutationFn: (payload) => save({ data: payload }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["teacher-classes"] });
      toast.success("Class updated.");
      onSaved?.();
    },
    onError: (failure) => setError(updateClassErrorMessage(failure)),
  });

  const update = (name) => (event) => {
    const value = event.target.value;
    setValues((current) => ({ ...current, [name]: value }));
    setProblems((current) => ({ ...current, [name]: undefined }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const found = updateClassProblems(values);
    setProblems(found);
    setError("");
    if (Object.keys(found).length) return;
    mutation.mutate(updateClassPayload(klass.id, values));
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {FIELDS.map((field) => (
        <div key={field.name}>
          <Label
            htmlFor={`edit-${field.name}`}
            className="text-[0.8125rem] font-medium text-slate-800"
          >
            {field.label}
            {field.optional ? (
              <span className="ml-1 font-normal text-slate-500">(optional)</span>
            ) : (
              <span className="ml-0.5 text-deadline" aria-hidden="true">*</span>
            )}
          </Label>
          <Input
            id={`edit-${field.name}`}
            value={values[field.name]}
            onChange={update(field.name)}
            maxLength={field.maxLength}
            placeholder={field.placeholder}
            autoComplete="off"
            disabled={mutation.isPending}
            aria-invalid={Boolean(problems[field.name])}
            aria-describedby={problems[field.name] ? `edit-${field.name}-error` : undefined}
            className="mt-1.5 h-11"
          />
          {problems[field.name] && (
            <p
              id={`edit-${field.name}-error`}
              role="alert"
              className="mt-1.5 text-[0.8125rem] text-red-700"
            >
              {problems[field.name]}
            </p>
          )}
        </div>
      ))}

      {error && (
        <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-[0.8125rem] text-red-700">
          {error}
        </p>
      )}

      <div className="flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:justify-end">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={mutation.isPending}
          className="h-11 rounded-md sm:h-10"
        >
          Cancel
        </Button>
        <Button type="submit" disabled={mutation.isPending} className="h-11 rounded-md sm:h-10">
          {mutation.isPending ? "Saving…" : "Save changes"}
        </Button>
      </div>
    </form>
  );
}