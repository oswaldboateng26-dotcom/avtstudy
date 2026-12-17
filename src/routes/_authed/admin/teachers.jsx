import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { AlertCircle, CheckCircle2, Loader2, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ListSkeleton, LoadErrorState } from "@/components/app/Skeletons";
import TeacherStatusBadge from "@/components/teacher/TeacherStatusBadge";
import { formatDate } from "@/lib/study";
import { listTeachers, provisionTeacher, setTeacherStatus } from "@/lib/teacher-fns";

export const Route = createFileRoute("/_authed/admin/teachers")({
  component: AdminTeachers,
});

const EMPTY = { institution_id: "", email: "", display_name: "", department: "" };

/**
 * Administrator-only teacher provisioning.
 *
 * Every action here calls a server function that re-checks the admin role, so the
 * screen is a convenience, not the security boundary.
 */
function AdminTeachers() {
  const queryClient = useQueryClient();
  const fetchTeachers = useServerFn(listTeachers);
  const provision = useServerFn(provisionTeacher);
  const changeStatus = useServerFn(setTeacherStatus);

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["admin-teachers"],
    queryFn: () => fetchTeachers(),
  });

  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [busyId, setBusyId] = useState(null);
  const [message, setMessage] = useState(null);

  const refresh = () => queryClient.invalidateQueries({ queryKey: ["admin-teachers"] });

  const submit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setMessage(null);
    try {
      const result = await provision({ data: form });
      if (result?.ok) {
        setMessage({
          type: "ok",
          text: result.invited
            ? "Invitation sent and teacher account created. Activate it when you are ready."
            : "Teacher account created. Activate it when you are ready.",
        });
        setForm({ ...EMPTY, institution_id: form.institution_id });
        await refresh();
      } else {
        setMessage({ type: "error", text: result?.error || "That did not work." });
      }
    } catch (error) {
      setMessage({ type: "error", text: error?.message || "That did not work." });
    } finally {
      setSaving(false);
    }
  };

  const update = async (teacher, status) => {
    setBusyId(teacher.id);
    setMessage(null);
    try {
      const result = await changeStatus({ data: { teacher_id: teacher.id, status } });
      if (result?.ok) await refresh();
      else setMessage({ type: "error", text: result?.error || "That did not work." });
    } catch (error) {
      setMessage({ type: "error", text: error?.message || "That did not work." });
    } finally {
      setBusyId(null);
    }
  };

  if (isLoading) return <ListSkeleton label="Loading teacher accounts" rows={3} />;
  if (isError) {
    return (
      <LoadErrorState
        title="We could not load teacher accounts"
        onRetry={() => refetch()}
      />
    );
  }

  const institutions = data?.institutions || [];
  const teachers = data?.teachers || [];

  return (
    <div className="space-y-5">
      <section className="rounded-2xl border border-slate-200 bg-card p-5">
        <h2 className="flex items-center gap-2 text-[0.9375rem] font-semibold text-ink">
          <UserPlus className="h-4 w-4 text-slate-400" aria-hidden="true" />
          Add a teacher
        </h2>
        <p className="mt-1 text-[11.5px] leading-relaxed text-slate-500">
          The invitation is sent by the platform. The teacher account is created as awaiting
          approval and opens only once you activate it.
        </p>

        {institutions.length === 0 ? (
          <p className="mt-3 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 text-[0.8125rem] text-slate-600">
            No institutions exist yet. Add one on the app&apos;s Data page before creating teacher
            accounts — a teacher must belong to an institution.
          </p>
        ) : (
          <form onSubmit={submit} className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <Label htmlFor="teacher-institution">Institution</Label>
              <select
                id="teacher-institution"
                value={form.institution_id}
                onChange={(event) => setForm({ ...form, institution_id: event.target.value })}
                className="mt-1.5 h-11 w-full rounded-md border border-input bg-transparent px-3 text-sm"
                required
              >
                <option value="">Choose an institution</option>
                {institutions.map((institution) => (
                  <option key={institution.id} value={institution.id}>
                    {institution.name}
                    {institution.status === "archived" ? " (archived)" : ""}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <Label htmlFor="teacher-email">Teacher email</Label>
              <Input
                id="teacher-email"
                type="email"
                value={form.email}
                onChange={(event) => setForm({ ...form, email: event.target.value })}
                className="mt-1.5 h-11"
                maxLength={200}
                required
              />
            </div>

            <div>
              <Label htmlFor="teacher-name">Display name</Label>
              <Input
                id="teacher-name"
                value={form.display_name}
                onChange={(event) => setForm({ ...form, display_name: event.target.value })}
                className="mt-1.5 h-11"
                maxLength={120}
                required
              />
            </div>

            <div className="sm:col-span-2">
              <Label htmlFor="teacher-department">Department (optional)</Label>
              <Input
                id="teacher-department"
                value={form.department}
                onChange={(event) => setForm({ ...form, department: event.target.value })}
                className="mt-1.5 h-11"
                maxLength={120}
              />
            </div>

            <div className="sm:col-span-2">
              <Button type="submit" disabled={saving} className="h-11">
                {saving && <Loader2 className="mr-1.5 h-4 w-4 animate-spin" aria-hidden="true" />}
                Send invitation and create account
              </Button>
            </div>
          </form>
        )}

        {message && (
          <p
            role="status"
            className={
              "mt-4 flex items-start gap-1.5 rounded-lg px-3 py-2 text-[0.8125rem] " +
              (message.type === "ok" ? "bg-emerald-50 text-emerald-900" : "bg-red-50 text-red-800")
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
      </section>

      <section className="rounded-2xl border border-slate-200 bg-card p-5">
        <h2 className="text-[0.9375rem] font-semibold text-ink">Teacher accounts</h2>
        <p className="mt-1 text-[11.5px] text-slate-500">
          {teachers.length} {teachers.length === 1 ? "account" : "accounts"}
        </p>

        {teachers.length === 0 ? (
          <p className="mt-3 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 text-[0.8125rem] text-slate-600">
            No teacher accounts yet.
          </p>
        ) : (
          <ul className="mt-3 divide-y divide-slate-100">
            {teachers.map((teacher) => (
              <li key={teacher.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-[0.875rem] font-semibold text-ink">
                      {teacher.display_name || "Unnamed teacher"}
                    </p>
                    <TeacherStatusBadge status={teacher.status} />
                  </div>
                  <p className="mt-0.5 truncate text-[11.5px] text-slate-600">
                    {teacher.email || "No email on record"} · {teacher.institution}
                    {teacher.department ? ` · ${teacher.department}` : ""}
                  </p>
                  <p className="text-[11px] text-slate-400">
                    Created {teacher.created_date ? formatDate(teacher.created_date) : "unknown"}
                  </p>
                </div>

                <div className="flex shrink-0 gap-1.5">
                  {teacher.status !== "active" && (
                    <Button
                      size="sm"
                      variant="outline"
                      disabled={busyId === teacher.id}
                      onClick={() => update(teacher, "active")}
                    >
                      Activate
                    </Button>
                  )}
                  {teacher.status === "active" && (
                    <Button
                      size="sm"
                      variant="outline"
                      disabled={busyId === teacher.id}
                      onClick={() => update(teacher, "pending")}
                    >
                      Return to pending
                    </Button>
                  )}
                  {teacher.status !== "suspended" && (
                    <Button
                      size="sm"
                      variant="ghost"
                      disabled={busyId === teacher.id}
                      onClick={() => update(teacher, "suspended")}
                    >
                      Suspend
                    </Button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}