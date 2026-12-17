import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createClass } from "@/lib/class-fns";
import {
  CLASS_NAME_MAX,
  SUBJECT_MAX,
  YEAR_GROUP_MAX,
  createClassErrorMessage,
  createClassPayload,
  createClassProblems,
} from "@/lib/classForm";

const EMPTY = { name: "", subject_name: "", year_group: "" };

/**
 * The create-class form.
 *
 * It submits through the `createClass` server function and nothing else: the
 * browser never writes to TeacherClass. The server decides the owner, the
 * institution and the active-teacher check, so this form only collects text.
 */
export default function CreateClassForm({ onCreated, onCancel }) {
  const submitToServer = useServerFn(createClass);
  const queryClient = useQueryClient();

  const [values, setValues] = useState(EMPTY);
  const [problems, setProblems] = useState({});
  const [error, setError] = useState("");

  const mutation = useMutation({
    mutationFn: (payload) => submitToServer({ data: payload }),
    onSuccess: (result) => {
      queryClient.invalidateQueries({ queryKey: ["teacher-classes"] });
      toast.success(`${result?.class?.name || "Class"} created.`);
      setValues(EMPTY);
      setProblems({});
      setError("");
      onCreated?.();
    },
    onError: (failure) => setError(createClassErrorMessage(failure)),
  });

  const update = (name) => (event) => {
    const value = event.target.value;
    setValues((current) => ({ ...current, [name]: value }));
    setProblems((current) => ({ ...current, [name]: undefined }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const found = createClassProblems(values);
    setProblems(found);
    setError("");
    if (Object.keys(found).length) return;
    mutation.mutate(createClassPayload(values));
  };

  const renderField = ({ name, label, hint, maxLength, placeholder, optional }) => (
    <div key={name}>
      <Label htmlFor={`class-${name}`} className="text-[0.8125rem] font-medium text-slate-800">
        {label}
        {optional ? (
          <span className="ml-1 font-normal text-slate-500">(optional)</span>
        ) : (
          <span className="ml-0.5 text-deadline" aria-hidden="true">*</span>
        )}
      </Label>
      <Input
        id={`class-${name}`}
        value={values[name]}
        onChange={update(name)}
        maxLength={maxLength}
        placeholder={placeholder}
        autoComplete="off"
        disabled={mutation.isPending}
        aria-invalid={Boolean(problems[name])}
        aria-describedby={problems[name] ? `class-${name}-error` : undefined}
        className="mt-1.5 h-11"
      />
      {problems[name] ? (
        <p id={`class-${name}-error`} role="alert" className="mt-1.5 text-[0.8125rem] text-red-700">
          {problems[name]}
        </p>
      ) : (
        hint && <p className="mt-1.5 text-[11.5px] leading-relaxed text-slate-500">{hint}</p>
      )}
    </div>
  );

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {[
        {
          name: "name",
          label: "Class name",
          placeholder: "e.g. T Level Management — Group A",
          maxLength: CLASS_NAME_MAX,
        },
        {
          name: "subject_name",
          label: "Qualification or subject",
          hint: "Shown on the class card. You can change it later.",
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
      ].map(renderField)}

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
          {mutation.isPending ? "Creating…" : "Create class"}
        </Button>
      </div>
    </form>
  );
}