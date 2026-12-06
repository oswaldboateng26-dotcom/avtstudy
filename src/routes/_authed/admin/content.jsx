import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Loader2, Pencil, Plus } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { asItems } from "@/lib/study";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { VerificationBadge } from "@/components/app/Badges";

export const Route = createFileRoute("/_authed/admin/content")({
  component: AdminContent,
});

const STATUSES = ["not_researched", "research_in_progress", "draft_created", "awaiting_verification", "verified", "published", "needs_updating"];

const EMPTY = {
  specification_id: "",
  component_name: "",
  title: "",
  spec_ref: "",
  sort_order: 0,
  status: "draft_created",
  summary: "",
  notes: "",
  key_terms: "",
  misconceptions: "",
  exam_tips: "",
  learning_objectives: "",
};

const linesToArray = (text) => text.split("\n").map((s) => s.trim()).filter(Boolean);

function AdminContent() {
  const queryClient = useQueryClient();
  const [specFilter, setSpecFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);

  const { data, isLoading } = useQuery({
    queryKey: ["admin-content"],
    queryFn: async () => {
      const [specPage, topicPage] = await Promise.all([
        base44.entities.Specification.list({ limit: 400 }),
        base44.entities.Topic.list({ limit: 500 }),
      ]);
      return { specs: asItems(specPage), topics: asItems(topicPage) };
    },
  });

  const topics = useMemo(() => {
    let list = data?.topics || [];
    if (specFilter) list = list.filter((t) => t.specification_id === specFilter);
    if (statusFilter) list = list.filter((t) => t.status === statusFilter);
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter((t) => t.title.toLowerCase().includes(q) || (t.spec_ref || "").toLowerCase().includes(q));
    }
    return list;
  }, [data, specFilter, statusFilter, search]);

  const specById = {};
  (data?.specs || []).forEach((s) => {
    specById[s.id] = s;
  });

  const openNew = () => setEditing({ ...EMPTY, specification_id: specFilter || (data?.specs || [])[0]?.id || "" });

  const openEdit = (topic) =>
    setEditing({
      ...EMPTY,
      ...topic,
      key_terms: (topic.key_terms || []).join("\n"),
      misconceptions: (topic.misconceptions || []).join("\n"),
      exam_tips: (topic.exam_tips || []).join("\n"),
      learning_objectives: (topic.learning_objectives || []).join("\n"),
    });

  const save = async () => {
    if (!editing?.title || !editing?.specification_id) return;
    setSaving(true);
    try {
      const payload = {
        specification_id: editing.specification_id,
        component_id: editing.component_id || "",
        component_name: editing.component_name || "",
        title: editing.title,
        spec_ref: editing.spec_ref || "",
        sort_order: Number(editing.sort_order) || 0,
        status: editing.status,
        summary: editing.summary || "",
        notes: editing.notes || "",
        key_terms: linesToArray(editing.key_terms || ""),
        misconceptions: linesToArray(editing.misconceptions || ""),
        exam_tips: linesToArray(editing.exam_tips || ""),
        learning_objectives: linesToArray(editing.learning_objectives || ""),
        last_verified: new Date().toISOString().slice(0, 10),
      };
      if (editing.id) await base44.entities.Topic.update(editing.id, payload);
      else await base44.entities.Topic.create(payload);
      await queryClient.invalidateQueries({ queryKey: ["admin-content"] });
      setEditing(null);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="grid flex-1 gap-2 sm:grid-cols-3">
          <label className="block">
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
          <label className="block">
            <span className="label-meta">Status</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-[0.8125rem]"
            >
              <option value="">All statuses</option>
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s.replace(/_/g, " ")}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="label-meta">Search</span>
            <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Topic title or reference" className="mt-1 h-10" />
          </label>
        </div>
        <Button onClick={openNew} className="h-10 rounded-full px-4">
          <Plus className="mr-1.5 h-4 w-4" aria-hidden="true" />
          New topic
        </Button>
      </div>

      {isLoading ? (
        <div className="flex h-40 items-center justify-center">
          <Loader2 className="h-5 w-5 animate-spin text-slate-400" aria-hidden="true" />
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full min-w-[720px] text-left text-[0.8125rem]">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase tracking-wider text-slate-500">
                <th className="px-4 py-2.5 font-semibold">Topic</th>
                <th className="px-4 py-2.5 font-semibold">Specification</th>
                <th className="px-4 py-2.5 font-semibold">Reference</th>
                <th className="px-4 py-2.5 font-semibold">Status</th>
                <th className="px-4 py-2.5" />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {topics.map((t) => {
                const spec = specById[t.specification_id];
                return (
                  <tr key={t.id} className="hover:bg-slate-50">
                    <td className="px-4 py-2.5">
                      <p className="font-medium text-slate-900">{t.title}</p>
                      <p className="text-[11px] text-slate-500">{t.component_name || "No component"}</p>
                    </td>
                    <td className="px-4 py-2.5 text-slate-600">
                      {spec ? `${spec.subject_name} — ${spec.awarding_body}${spec.code ? ` ${spec.code}` : ""}` : "—"}
                    </td>
                    <td className="px-4 py-2.5 text-slate-600">{t.spec_ref || "—"}</td>
                    <td className="px-4 py-2.5">
                      <VerificationBadge status={t.status} />
                    </td>
                    <td className="px-4 py-2.5 text-right">
                      <button
                        type="button"
                        onClick={() => openEdit(t)}
                        className="inline-flex h-8 items-center gap-1 rounded-lg px-2 text-[11.5px] font-semibold text-primary hover:bg-primary/5"
                      >
                        <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                        Edit
                      </button>
                    </td>
                  </tr>
                );
              })}
              {!topics.length && (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-slate-500">
                    No topics match these filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      <Dialog open={!!editing} onOpenChange={(open) => !open && setEditing(null)}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>{editing?.id ? "Edit topic" : "New topic"}</DialogTitle>
          </DialogHeader>

          {editing && (
            <div className="grid gap-3">
              <div className="grid gap-3 sm:grid-cols-2">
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
                <label className="block">
                  <span className="label-meta">Status</span>
                  <select
                    value={editing.status}
                    onChange={(e) => setEditing({ ...editing, status: e.target.value })}
                    className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-[0.8125rem]"
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s.replace(/_/g, " ")}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <Label htmlFor="t-title">Topic title</Label>
                  <Input id="t-title" value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })} className="mt-1.5" />
                </div>
                <div>
                  <Label htmlFor="t-comp">Component</Label>
                  <Input
                    id="t-comp"
                    value={editing.component_name || ""}
                    onChange={(e) => setEditing({ ...editing, component_name: e.target.value })}
                    className="mt-1.5"
                    placeholder="e.g. Pure Mathematics"
                  />
                </div>
                <div>
                  <Label htmlFor="t-ref">Specification reference</Label>
                  <Input id="t-ref" value={editing.spec_ref || ""} onChange={(e) => setEditing({ ...editing, spec_ref: e.target.value })} className="mt-1.5" />
                </div>
                <div>
                  <Label htmlFor="t-order">Order</Label>
                  <Input
                    id="t-order"
                    type="number"
                    value={editing.sort_order || 0}
                    onChange={(e) => setEditing({ ...editing, sort_order: e.target.value })}
                    className="mt-1.5"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="t-summary">Summary</Label>
                <Input id="t-summary" value={editing.summary || ""} onChange={(e) => setEditing({ ...editing, summary: e.target.value })} className="mt-1.5" />
              </div>

              <div>
                <Label htmlFor="t-notes">Revision notes (markdown)</Label>
                <Textarea
                  id="t-notes"
                  value={editing.notes || ""}
                  onChange={(e) => setEditing({ ...editing, notes: e.target.value })}
                  className="mt-1.5 min-h-[180px] font-mono text-[12px]"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <Label htmlFor="t-terms">Key terms (one per line)</Label>
                  <Textarea id="t-terms" value={editing.key_terms} onChange={(e) => setEditing({ ...editing, key_terms: e.target.value })} className="mt-1.5 min-h-[80px] text-[12px]" />
                </div>
                <div>
                  <Label htmlFor="t-mis">Misconceptions (one per line)</Label>
                  <Textarea id="t-mis" value={editing.misconceptions} onChange={(e) => setEditing({ ...editing, misconceptions: e.target.value })} className="mt-1.5 min-h-[80px] text-[12px]" />
                </div>
                <div>
                  <Label htmlFor="t-tips">Exam tips (one per line)</Label>
                  <Textarea id="t-tips" value={editing.exam_tips} onChange={(e) => setEditing({ ...editing, exam_tips: e.target.value })} className="mt-1.5 min-h-[80px] text-[12px]" />
                </div>
                <div>
                  <Label htmlFor="t-obj">Learning objectives (one per line)</Label>
                  <Textarea id="t-obj" value={editing.learning_objectives} onChange={(e) => setEditing({ ...editing, learning_objectives: e.target.value })} className="mt-1.5 min-h-[80px] text-[12px]" />
                </div>
              </div>

              <div className="flex justify-end gap-2">
                <Button variant="ghost" onClick={() => setEditing(null)} className="h-10 rounded-full">
                  Cancel
                </Button>
                <Button onClick={save} disabled={saving || !editing.title} className="h-10 rounded-full px-5">
                  {saving && <Loader2 className="mr-1.5 h-4 w-4 animate-spin" aria-hidden="true" />}
                  Save topic
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}