import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";

export default function SpecialismPrompt({ enrolment, specialisms }) {
  const queryClient = useQueryClient();
  const [choice, setChoice] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const current = enrolment.occupational_specialism;

  const confirm = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      await base44.entities.Enrolment.update(enrolment.id, {
        occupational_specialism: choice,
        specialism_confirmed_at: new Date().toISOString(),
      });
      await queryClient.invalidateQueries();
    } catch {
      setError("We could not save your choice. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={confirm} className="rounded-xl border border-border bg-card p-5 sm:p-6">
      <fieldset>
        <legend className="text-[1.0625rem] font-semibold text-ink">Which specialism are you studying?</legend>
        <p className="mt-1 text-[0.875rem] leading-relaxed text-slate-600">
          {current
            ? `${enrolment.subject_name} is set to ${current}, but you may not have chosen that yourself. Pick yours so you see the right topics.`
            : `Pick your ${enrolment.subject_name} specialism to see its topics.`}{" "}
          Your progress is kept. If you are not sure, ask your teacher.
        </p>
        <div className="mt-4 grid gap-2 md:grid-cols-3">
          {specialisms.map((name) => (
            <label
              key={name}
              className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border border-input px-3 py-2.5 text-[0.875rem] font-medium text-ink has-[:checked]:border-ink has-[:checked]:bg-accent"
            >
              <input
                type="radio"
                name={`specialism-${enrolment.id}`}
                value={name}
                checked={choice === name}
                onChange={() => setChoice(name)}
                className="h-4 w-4 shrink-0 accent-[hsl(var(--action))]"
              />
              {name}
            </label>
          ))}
        </div>
      </fieldset>
      {error && (
        <p role="alert" className="mt-3 text-[0.8125rem] text-red-700">
          {error}
        </p>
      )}
      <Button type="submit" disabled={!choice || saving} className="mt-4 h-11 px-5">
        {saving && <Loader2 className="animate-spin" aria-hidden="true" />}
        Confirm my specialism
      </Button>
    </form>
  );
}