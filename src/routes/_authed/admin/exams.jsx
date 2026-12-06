import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Loader2, Pencil, Plus } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { asItems, formatDate } from "@/lib/study";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ExamStatusBadge } from "@/components/app/Badges";

export const Route = createFileRoute("/_authed/admin/exams")({
  component: AdminExams,
});

const STATUSES = ["not_confirmed", "provisional", "confirmed"];
const TYPES = ["written_exam", "core_exam", "esp", "nea", "practical", "other"];

const EMPTY = {
  specification_id: "",
  paper: "",
  paper_code: "",
  series: "Summer 2027",
  assessment_type: "written_exam",
  exam_date: "",
  start_time: "",
  duration_minutes: 120,
  status: "not_confirmed",
  source_url: "",
  sort_order: 0,
};

function AdminExams() {
  const queryClient = useQueryClient();
  const [specFilter, setSpecFilter] = useState("");
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);

  const { data, isLoading } = useQuery({
    queryKey: ["admin-exams"],
    queryFn: async () => {
      const [specPage, examPage] = await Promise.all([
        base44.entities.Specification.list({ limit: 400 }),
        base44.entities.ExamEntry.list({ limit: 400 }),
      ]);
      return { specs: asItems(specPage), exams: asItems(examPage) };
    },
  });

  const exams = useMemo(() => {
    const list = data?.exams || [];
    const filtered = specFilter ? list.filter((e) => e.specification_id === specFilter) : list;
    return filtered.sort((a, b) => (a.exam_date || "9999").localeCompare(b.exam_date || "9999"));
  }, [data, specFilter]);

  const specById = {};
  (data?.specs || []).forEach((s) => {
    specById[s.id] = s;
  });

  const openNew = () => {
    const spec = specById[specFilter];
    setEditing({
      ...EMPTY,
      specification_id: specFilter || "",
      subject_name: spec?.subject_name || "",
      awarding_body: spec?.awarding_body || "",
      spec_code: spec?.code || "",
      qualification_type: spec?.qualification_type || "a_level",
    });
  };

  const openEdit = (exam) => setEditing({ ...EMPTY, ...exam });

  const save = async () => {
    if (!editing?.specification_id || !editing?.paper) return;
    setSaving(true);
    try {
      const spec = specById[editing.specification_id] || {};
      const history = Array.isArray(editing.history) ? [...editing.history] : [];
      if (editing.id && (editing.exam_date !== editing._originalDate || editing.status !== editing._originalStatus)) {
        history.push({
          changed: new Date().toISOString(),
          from_date: editing._originalDate || "",
          to_date: editing.exam_date || "",
          from_status: editing._originalStatus || "",
          to_status: editing.status,
        });
      }

      const payload = {
        specification_id: editing.specification_id,
        qualification_type: spec.qualification_type || editing.qualification_type || "a_level",
        subject_name: spec.subject_name || editing.subject_name || "",
        awarding_body: spec.awarding_body || editing.awarding_body || "",
        spec_code: spec.code || editing.spec_code || "",
        series: editing.series || "",
        paper: editing.paper,
        paper_code: editing.paper_code || "",
        assessment_type: editing.assessment_type,
        exam_date: editing.exam_date || "",
        start_time: editing.start_time || "",
        duration_minutes: Number(editing.duration_minutes) || 0,
        timezone: "Europe/London",
        status: editing.status,
        source_url: editing.source_url || "",
        last_verified: new Date().toISOString().slice(0, 10),
        history,
        sort_order: Number(editing.sort_order) || 0,
      };

      if (editing.id) await base44.entities.ExamEntry.update(editing.id, payload);
      else await base44.entities.ExamEntry.create(payload);

      await queryClient.invalidateQueries({ queryKey: ["admin-exams"] });
      setEditing(null);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <label className="block w-full sm:max-w-sm">
          <span className="label-meta">Specification</span>
          <select
            value={specFilter}
            onChange={(e) => setSpecFilter(e.target.value)}
            className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-[0.8125rem]"
          >
            <option value="">All specifications</option>
            {(data?.specs || []).map((s) => (
              <option key={s.id} value={s.id}>
                {s.subject_name} — {s.awarding_body}
                {s.code ? ` ${s.code}` : ""}
              </option>
            ))}
          </select>
        </label>
        <Button onClick={openNew} className="h-10 rounded-full px-4">
          <Plus className="mr-1.5 h-4 w-4" aria-hidden="true" />
          Add paper
        </Button>
      </div>

      <p className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-[11.5px] leading-relaxed text-amber-900">
        Only enter dates published by the awarding organisation. Leave the date blank and the status as “not confirmed” until the
        official timetable is out. Every change is recorded in the paper&apos;s history.
      </p>

      {isLoading ? (
        <div className="flex h-40 items-center justify-center">
          <Loader2 className="h-5 w-5 animate-spin text-slate-400" aria-hidden="true" />
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full min-w-[780px] text-left text-[0.8125rem]">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase tracking-wider text-slate-500">
                <th className="px-4 py-2.5 font-semibold">Paper</th>
                <th className="px-4 py-2.5 font-semibold">Specification</th>
                <th className="px-4 py-2.5 font-semibold">Series</th>
                <th className="px-4 py-2.5 font-semibold">Date</th>
                <th className="px-4 py-2.5 font-semibold">Status</th>
                <th className="px-4 py-2.5" />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {exams.map((e) => (
                <tr key={e.id} className="hover:bg-slate-50">
                  <td className="px-4 py-2.5">
                    <p className="font-medium text-slate-900">{e.paper}</p>
                    <p className="text-[11px] capitalize text-slate-500">{String(e.assessment_type).replace(/_/g, " ")}</p>
                  </td>
                  <td className="px-4 py-2.5 text-slate-600">
                    {e.subject_name} — {e.awarding_body}
                    {e.spec_code ? ` ${e.spec_code}` : ""}
                  </td>
                  <td className="px-4 py-2.5 text-slate-600">{e.series}</td>
                  <td className="px-4 py-2.5 text-slate-600">
                    {e.exam_date ? `${formatDate(e.exam_date)}${e.start_time ? ` · ${e.start_time}` : ""}` : "—"}
                  </td>
                  <td className="px-4 py-2.5">
                    <ExamStatusBadge status={e.status} />
                  </td>
                  <td className="px-4 py-2.5 text-right">
                    <button
                      type="button"
                      onClick={() => openEdit(e)}
                      className="inline-flex h-8 items-center gap-1 rounded-lg px-2 text-[11.5px] font-semibold text-primary hover:bg-primary/5"
                    >
                      <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
              {!exams.length && (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-slate-500">
                    No papers recorded yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      <Dialog open={!!editing} onOpenChange={(open) => !open && setEditing(null)}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
          <DialogHeader>
            <DialogTitle>{editing?.id ? "Edit paper" : "Add paper"}</DialogTitle>
          </DialogHeader>

          {editing && (
            <div className="grid gap-3">
              <label className="block">
                <span className="label-meta">Specification</span>
                <select
                  value={editing.specification_id}
                  onChange={(e) => setEditing({ ...editing, specification_id: e.target.value })}
                  className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-[0.8125rem]"
                >
                  <option value="">Choose</option>
                  {(data?.specs || []).map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.subject_name} — {s.awarding_body}
                      {s.code ? ` ${s.code}` : ""}
                    </option>
                  ))}
                </select>
              </label>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <Label htmlFor="e-paper">Paper name</Label>
                  <Input id="e-paper" value={editing.paper} onChange={(e) => setEditing({ ...editing, paper: e.target.value })} className="mt-1.5" />
                </div>
                <div>
                  <Label htmlFor="e-code">Paper code</Label>
                  <Input id="e-code" value={editing.paper_code || ""} onChange={(e) => setEditing({ ...editing, paper_code: e.target.value })} className="mt-1.5" />
                </div>
                <div>
                  <Label htmlFor="e-series">Series</Label>
                  <Input id="e-series" value={editing.series} onChange={(e) => setEditing({ ...editing, series: e.target.value })} className="mt-1.5" />
                </div>
                <div>
                  <Label htmlFor="e-type">Assessment type</Label>
                  <select
                    id="e-type"
                    value={editing.assessment_type}
                    onChange={(e) => setEditing({ ...editing, assessment_type: e.target.value })}
                    className="mt-1.5 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-[0.8125rem]"
                  >
                    {TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t.replace(/_/g, " ")}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <Label htmlFor="e-date">Exam date</Label>
                  <Input
                    id="e-date"
                    type="date"
                    value={editing.exam_date || ""}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        exam_date: e.target.value,
                        _originalDate: editing._originalDate ?? editing.exam_date ?? "",
                        _originalStatus: editing._originalStatus ?? editing.status,
                      })
                    }
                    className="mt-1.5"
                  />
                </div>
                <div>
                  <Label htmlFor="e-time">Start time</Label>
                  <Input id="e-time" type="time" value={editing.start_time || ""} onChange={(e) => setEditing({ ...editing, start_time: e.target.value })} className="mt-1.5" />
                </div>
                <div>
                  <Label htmlFor="e-duration">Duration (minutes)</Label>
                  <Input
                    id="e-duration"
                    type="number"
                    value={editing.duration_minutes || 0}
                    onChange={(e) => setEditing({ ...editing, duration_minutes: e.target.value })}
                    className="mt-1.5"
                  />
                </div>
                <div>
                  <Label htmlFor="e-status">Confirmation</Label>
                  <select
                    id="e-status"
                    value={editing.status}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        status: e.target.value,
                        _originalDate: editing._originalDate ?? editing.exam_date ?? "",
                        _originalStatus: editing._originalStatus ?? editing.status,
                      })
                    }
                    className="mt-1.5 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-[0.8125rem]"
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s.replace(/_/g, " ")}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <Label htmlFor="e-source">Official source URL</Label>
                <Input id="e-source" value={editing.source_url || ""} onChange={(e) => setEditing({ ...editing, source_url: e.target.value })} className="mt-1.5" />
              </div>

              <div className="flex justify-end gap-2">
                <Button variant="ghost" onClick={() => setEditing(null)} className="h-10 rounded-full">
                  Cancel
                </Button>
                <Button onClick={save} disabled={saving || !editing.paper || !editing.specification_id} className="h-10 rounded-full px-5">
                  {saving && <Loader2 className="mr-1.5 h-4 w-4 animate-spin" aria-hidden="true" />}
                  Save paper
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}