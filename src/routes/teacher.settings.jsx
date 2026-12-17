import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { AlertCircle, Building2, CheckCircle2, Loader2, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useTeacher } from "@/components/teacher/TeacherContext";
import TeacherStatusBadge from "@/components/teacher/TeacherStatusBadge";
import { updateTeacherSettings } from "@/lib/teacher-fns";

export const Route = createFileRoute("/teacher/settings")({
  component: TeacherSettings,
});

/**
 * A teacher may change their display name and department and nothing else.
 * Institution and status are shown, not offered: they are the two values that
 * would let a teacher re-scope or re-enable their own account.
 */
function TeacherSettings() {
  const { profile, institution } = useTeacher();
  const queryClient = useQueryClient();
  const save = useServerFn(updateTeacherSettings);

  const [form, setForm] = useState({
    display_name: profile?.display_name || "",
    department: profile?.department || "",
  });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);

  const submit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setMessage(null);
    try {
      const result = await save({ data: form });
      if (result?.ok) {
        setMessage({ type: "ok", text: "Your details have been saved." });
        await queryClient.invalidateQueries({ queryKey: ["teacher-context"] });
      } else {
        setMessage({ type: "error", text: result?.error || "Those details could not be saved." });
      }
    } catch (error) {
      setMessage({ type: "error", text: error?.message || "Those details could not be saved." });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Settings</p>
        <h1 className="mt-1 text-[1.5rem] font-semibold text-ink">Account settings</h1>
        <p className="mt-1 text-[0.875rem] text-slate-600">
          Your name and department, and the details only an administrator can change.
        </p>
      </div>

      <form onSubmit={submit} className="rounded-2xl border border-slate-200 bg-card p-5">
        <h2 className="text-[0.9375rem] font-semibold text-ink">Your details</h2>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="teacher-display-name">Display name</Label>
            <Input
              id="teacher-display-name"
              value={form.display_name}
              onChange={(event) => setForm({ ...form, display_name: event.target.value })}
              className="mt-1.5 h-11"
              maxLength={120}
              required
            />
          </div>
          <div>
            <Label htmlFor="teacher-department">Department (optional)</Label>
            <Input
              id="teacher-department"
              value={form.department}
              onChange={(event) => setForm({ ...form, department: event.target.value })}
              className="mt-1.5 h-11"
              maxLength={120}
            />
          </div>
        </div>

        {message && (
          <p
            role="status"
            className={
              "mt-4 flex items-start gap-1.5 rounded-lg px-3 py-2 text-[0.8125rem] " +
              (message.type === "ok"
                ? "bg-emerald-50 text-emerald-900"
                : "bg-red-50 text-red-800")
            }
          >
            {message.type === "ok" ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            {message.text}
          </p>
        )}

        <Button type="submit" disabled={saving} className="mt-4 h-11">
          {saving && <Loader2 className="mr-1.5 h-4 w-4 animate-spin" aria-hidden="true" />}
          Save changes
        </Button>
      </form>

      <section className="rounded-2xl border border-slate-200 bg-card p-5">
        <h2 className="flex items-center gap-2 text-[0.9375rem] font-semibold text-ink">
          <Lock className="h-4 w-4 text-slate-400" aria-hidden="true" />
          Managed by AVT Study
        </h2>

        <dl className="mt-3 grid gap-3 sm:grid-cols-2">
          <div>
            <dt className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
              Institution
            </dt>
            <dd className="mt-1 text-[0.875rem] font-medium text-slate-800">
              {institution?.name || "Not set"}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Account status
            </dt>
            <dd className="mt-1">
              <TeacherStatusBadge status={profile?.status} />
            </dd>
          </div>
        </dl>

        <p className="mt-3 text-[11.5px] leading-relaxed text-slate-500">
          Your institution and account status can only be changed by an AVT Study administrator.
        </p>
      </section>
    </div>
  );
}