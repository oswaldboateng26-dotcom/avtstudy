import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Loader2, Plus } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { asItems, LIFECYCLE, QUALIFICATION_LABELS, VERIFICATION } from "@/lib/study";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { LifecycleBadge, QualificationPill } from "@/components/app/Badges";

export const Route = createFileRoute("/_authed/admin/catalogue")({
  component: AdminCatalogue,
});

const VERIF_STATUSES = Object.keys(VERIFICATION);
const LIFECYCLES = Object.keys(LIFECYCLE);

function AdminCatalogue() {
  const queryClient = useQueryClient();
  const [tab, setTab] = useState("subjects");
  const [subjectDialog, setSubjectDialog] = useState(null);
  const [specDialog, setSpecDialog] = useState(null);
  const [saving, setSaving] = useState(false);

  const { data, isLoading } = useQuery({
    queryKey: ["admin-catalogue"],
    queryFn: async () => {
      const [subjectPage, specPage] = await Promise.all([
        base44.entities.Subject.list({ sort: "sort_order", limit: 400 }),
        base44.entities.Specification.list({ limit: 400 }),
      ]);
      return { subjects: asItems(subjectPage), specs: asItems(specPage) };
    },
  });

  const specCount = useMemo(() => {
    const counts = {};
    (data?.specs || []).forEach((s) => {
      counts[s.subject_id] = (counts[s.subject_id] || 0) + 1;
    });
    return counts;
  }, [data]);

  const saveSubject = async () => {
    setSaving(true);
    try {
      const payload = {
        name: subjectDialog.name,
        slug: subjectDialog.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
        qualification_type: subjectDialog.qualification_type,
        route_area: subjectDialog.route_area || "",
        status: subjectDialog.status || "active",
        summary: subjectDialog.summary || "",
        sort_order: Number(subjectDialog.sort_order) || 0,
      };
      if (subjectDialog.id) await base44.entities.Subject.update(subjectDialog.id, payload);
      else await base44.entities.Subject.create(payload);
      await queryClient.invalidateQueries({ queryKey: ["admin-catalogue"] });
      await queryClient.invalidateQueries({ queryKey: ["catalogue"] });
      setSubjectDialog(null);
    } finally {
      setSaving(false);
    }
  };

  const saveSpec = async () => {
    setSaving(true);
    try {
      const subject = (data?.subjects || []).find((s) => s.id === specDialog.subject_id);
      const payload = {
        subject_id: specDialog.subject_id,
        subject_name: subject?.name || "",
        qualification_type: subject?.qualification_type || "a_level",
        awarding_body: specDialog.awarding_body,
        code: specDialog.code || "",
        title: specDialog.title || "",
        version: specDialog.version || "",
        first_teaching: specDialog.first_teaching || "",
        exam_series: specDialog.exam_series || "",
        spec_url: specDialog.spec_url || "",
        verification_status: specDialog.verification_status,
        lifecycle: specDialog.lifecycle,
        summary: specDialog.summary || "",
        content_note: specDialog.content_note || "",
        last_verified: new Date().toISOString().slice(0, 10),
      };
      if (specDialog.id) await base44.entities.Specification.update(specDialog.id, payload);
      else await base44.entities.Specification.create(payload);
      await queryClient.invalidateQueries({ queryKey: ["admin-catalogue"] });
      await queryClient.invalidateQueries({ queryKey: ["catalogue"] });
      setSpecDialog(null);
    } finally {
      setSaving(false);
    }
  };

  const setSpecStatus = async (spec, patch) => {
    await base44.entities.Specification.update(spec.id, { ...patch, last_verified: new Date().toISOString().slice(0, 10) });
    queryClient.invalidateQueries({ queryKey: ["admin-catalogue"] });
    queryClient.invalidateQueries({ queryKey: ["catalogue"] });
  };

  if (isLoading) {
    return (
      <div className="flex h-40 items-center justify-center">
        <Loader2 className="h-5 w-5 animate-spin text-slate-400" aria-hidden="true" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-1 rounded-xl bg-slate-100 p-1">
          {[
            { key: "subjects", label: "Subjects" },
            { key: "specs", label: "Specifications" },
          ].map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setTab(t.key)}
              className={
                "rounded-lg px-3.5 py-2 text-[0.8125rem] font-semibold " +
                (tab === t.key ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-800")
              }
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === "subjects" ? (
          <Button
            onClick={() => setSubjectDialog({ name: "", qualification_type: "a_level", route_area: "", status: "active", summary: "", sort_order: 0 })}
            className="h-10 rounded-full px-4"
          >
            <Plus className="mr-1.5 h-4 w-4" aria-hidden="true" />
            Add subject
          </Button>
        ) : (
          <Button
            onClick={() =>
              setSpecDialog({
                subject_id: "",
                awarding_body: "",
                code: "",
                title: "",
                exam_series: "Summer 2027",
                verification_status: "draft_created",
                lifecycle: "active",
              })
            }
            className="h-10 rounded-full px-4"
          >
            <Plus className="mr-1.5 h-4 w-4" aria-hidden="true" />
            Add specification
          </Button>
        )}
      </div>

      {tab === "subjects" ? (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full min-w-[680px] text-left text-[0.8125rem]">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase tracking-wider text-slate-500">
                <th className="px-4 py-2.5 font-semibold">Subject</th>
                <th className="px-4 py-2.5 font-semibold">Type</th>
                <th className="px-4 py-2.5 font-semibold">Route / group</th>
                <th className="px-4 py-2.5 font-semibold">Specs</th>
                <th className="px-4 py-2.5 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {(data?.subjects || []).map((s) => (
                <tr key={s.id} className="hover:bg-slate-50">
                  <td className="px-4 py-2.5 font-medium text-slate-900">{s.name}</td>
                  <td className="px-4 py-2.5">
                    <QualificationPill type={s.qualification_type} />
                  </td>
                  <td className="px-4 py-2.5 text-slate-600">{s.route_area || "—"}</td>
                  <td className="px-4 py-2.5 text-slate-600">{specCount[s.id] || 0}</td>
                  <td className="px-4 py-2.5">
                    <LifecycleBadge status={s.status === "coming_soon" ? "coming_soon" : "active"} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full min-w-[820px] text-left text-[0.8125rem]">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase tracking-wider text-slate-500">
                <th className="px-4 py-2.5 font-semibold">Specification</th>
                <th className="px-4 py-2.5 font-semibold">Code</th>
                <th className="px-4 py-2.5 font-semibold">Content status</th>
                <th className="px-4 py-2.5 font-semibold">Lifecycle</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {(data?.specs || []).map((s) => (
                <tr key={s.id} className="hover:bg-slate-50">
                  <td className="px-4 py-2.5">
                    <p className="font-medium text-slate-900">{s.subject_name}</p>
                    <p className="text-[11px] text-slate-500">
                      {s.awarding_body} · {s.title}
                    </p>
                  </td>
                  <td className="px-4 py-2.5 text-slate-600">{s.code || "—"}</td>
                  <td className="px-4 py-2.5">
                    <select
                      value={s.verification_status}
                      onChange={(e) => setSpecStatus(s, { verification_status: e.target.value })}
                      className="h-8 rounded-md border border-slate-200 bg-white px-2 text-[11.5px]"
                      aria-label={`Content status for ${s.subject_name}`}
                    >
                      {VERIF_STATUSES.map((v) => (
                        <option key={v} value={v}>
                          {v.replace(/_/g, " ")}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-4 py-2.5">
                    <select
                      value={s.lifecycle}
                      onChange={(e) => setSpecStatus(s, { lifecycle: e.target.value })}
                      className="h-8 rounded-md border border-slate-200 bg-white px-2 text-[11.5px]"
                      aria-label={`Lifecycle for ${s.subject_name}`}
                    >
                      {LIFECYCLES.map((l) => (
                        <option key={l} value={l}>
                          {l.replace(/_/g, " ")}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Dialog open={!!subjectDialog} onOpenChange={(open) => !open && setSubjectDialog(null)}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Add subject</DialogTitle>
          </DialogHeader>
          {subjectDialog && (
            <div className="grid gap-3">
              <div>
                <Label htmlFor="s-name">Subject name</Label>
                <Input id="s-name" value={subjectDialog.name} onChange={(e) => setSubjectDialog({ ...subjectDialog, name: e.target.value })} className="mt-1.5" />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <Label htmlFor="s-type">Qualification</Label>
                  <select
                    id="s-type"
                    value={subjectDialog.qualification_type}
                    onChange={(e) => setSubjectDialog({ ...subjectDialog, qualification_type: e.target.value })}
                    className="mt-1.5 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-[0.8125rem]"
                  >
                    {Object.entries(QUALIFICATION_LABELS).map(([k, v]) => (
                      <option key={k} value={k}>
                        {v}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <Label htmlFor="s-status">Status</Label>
                  <select
                    id="s-status"
                    value={subjectDialog.status}
                    onChange={(e) => setSubjectDialog({ ...subjectDialog, status: e.target.value })}
                    className="mt-1.5 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-[0.8125rem]"
                  >
                    {["active", "coming_soon", "final_enrolment", "closed"].map((s) => (
                      <option key={s} value={s}>
                        {s.replace(/_/g, " ")}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <Label htmlFor="s-route">Route or group</Label>
                <Input id="s-route" value={subjectDialog.route_area || ""} onChange={(e) => setSubjectDialog({ ...subjectDialog, route_area: e.target.value })} className="mt-1.5" />
              </div>
              <div>
                <Label htmlFor="s-summary">Summary</Label>
                <Input id="s-summary" value={subjectDialog.summary || ""} onChange={(e) => setSubjectDialog({ ...subjectDialog, summary: e.target.value })} className="mt-1.5" />
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="ghost" onClick={() => setSubjectDialog(null)} className="h-10 rounded-full">
                  Cancel
                </Button>
                <Button onClick={saveSubject} disabled={saving || !subjectDialog.name} className="h-10 rounded-full px-5">
                  {saving && <Loader2 className="mr-1.5 h-4 w-4 animate-spin" aria-hidden="true" />}
                  Save subject
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={!!specDialog} onOpenChange={(open) => !open && setSpecDialog(null)}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Add specification</DialogTitle>
          </DialogHeader>
          {specDialog && (
            <div className="grid gap-3">
              <div>
                <Label htmlFor="sp-subject">Subject</Label>
                <select
                  id="sp-subject"
                  value={specDialog.subject_id}
                  onChange={(e) => setSpecDialog({ ...specDialog, subject_id: e.target.value })}
                  className="mt-1.5 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-[0.8125rem]"
                >
                  <option value="">Choose</option>
                  {(data?.subjects || []).map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} ({QUALIFICATION_LABELS[s.qualification_type]})
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <Label htmlFor="sp-board">Awarding organisation</Label>
                  <Input id="sp-board" value={specDialog.awarding_body} onChange={(e) => setSpecDialog({ ...specDialog, awarding_body: e.target.value })} className="mt-1.5" />
                </div>
                <div>
                  <Label htmlFor="sp-code">Specification code</Label>
                  <Input id="sp-code" value={specDialog.code || ""} onChange={(e) => setSpecDialog({ ...specDialog, code: e.target.value })} className="mt-1.5" />
                </div>
              </div>
              <div>
                <Label htmlFor="sp-title">Official title</Label>
                <Input id="sp-title" value={specDialog.title || ""} onChange={(e) => setSpecDialog({ ...specDialog, title: e.target.value })} className="mt-1.5" />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <Label htmlFor="sp-series">Exam series</Label>
                  <Input id="sp-series" value={specDialog.exam_series || ""} onChange={(e) => setSpecDialog({ ...specDialog, exam_series: e.target.value })} className="mt-1.5" />
                </div>
                <div>
                  <Label htmlFor="sp-version">Version</Label>
                  <Input id="sp-version" value={specDialog.version || ""} onChange={(e) => setSpecDialog({ ...specDialog, version: e.target.value })} className="mt-1.5" />
                </div>
                <div>
                  <Label htmlFor="sp-content">Content status</Label>
                  <select
                    id="sp-content"
                    value={specDialog.verification_status}
                    onChange={(e) => setSpecDialog({ ...specDialog, verification_status: e.target.value })}
                    className="mt-1.5 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-[0.8125rem]"
                  >
                    {VERIF_STATUSES.map((v) => (
                      <option key={v} value={v}>
                        {v.replace(/_/g, " ")}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <Label htmlFor="sp-life">Lifecycle</Label>
                  <select
                    id="sp-life"
                    value={specDialog.lifecycle}
                    onChange={(e) => setSpecDialog({ ...specDialog, lifecycle: e.target.value })}
                    className="mt-1.5 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-[0.8125rem]"
                  >
                    {LIFECYCLES.map((l) => (
                      <option key={l} value={l}>
                        {l.replace(/_/g, " ")}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <Label htmlFor="sp-url">Official specification URL</Label>
                <Input id="sp-url" value={specDialog.spec_url || ""} onChange={(e) => setSpecDialog({ ...specDialog, spec_url: e.target.value })} className="mt-1.5" />
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="ghost" onClick={() => setSpecDialog(null)} className="h-10 rounded-full">
                  Cancel
                </Button>
                <Button onClick={saveSpec} disabled={saving || !specDialog.subject_id || !specDialog.awarding_body} className="h-10 rounded-full px-5">
                  {saving && <Loader2 className="mr-1.5 h-4 w-4 animate-spin" aria-hidden="true" />}
                  Save specification
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}