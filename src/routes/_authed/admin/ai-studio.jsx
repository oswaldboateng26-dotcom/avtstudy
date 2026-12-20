import { useEffect, useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Bot, CheckCircle2, CircleAlert, FileText, Loader2, Sparkles, XCircle } from "lucide-react";
import { getTeachingStudioOptions, generateTeachingDraft, decideTeachingDraft } from "@/lib/teachingStudioFns";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import AssistantMessage from "@/components/app/AssistantMessage";

export const Route = createFileRoute("/_authed/admin/ai-studio")({
  head: () => ({ meta: [{ title: "AI Teaching Studio | AVT Study" }] }),
  component: TeachingStudio
});

function TeachingStudio() {
  const queryClient = useQueryClient();
  const getOptions = useServerFn(getTeachingStudioOptions);
  const generate = useServerFn(generateTeachingDraft);
  const decide = useServerFn(decideTeachingDraft);
  const [specificationId, setSpecificationId] = useState("");
  const [criterionId, setCriterionId] = useState("");
  const [topicId, setTopicId] = useState("");
  const [brief, setBrief] = useState("");
  const [busy, setBusy] = useState(false);
  const [decisionBusy, setDecisionBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  const { data, isLoading, refetch } = useQuery({
    queryKey: ["teaching-studio-options", specificationId],
    queryFn: () => getOptions({ data: { specificationId: specificationId || undefined } })
  });

  useEffect(() => {
    if (!specificationId && data?.specifications?.length) {
      const preferred = data.specifications.find((s) => s.code === "8715") || data.specifications[0];
      setSpecificationId(preferred.id);
    }
  }, [data, specificationId]);

  const criteria = useMemo(
    () => (data?.criteria || []).filter((c) => c.specification_id === specificationId).sort((a, b) => a.ref.localeCompare(b.ref, undefined, { numeric: true })),
    [data, specificationId]
  );
  const topics = useMemo(
    () => (data?.topics || []).filter((t) => t.specification_id === specificationId).sort((a, b) => a.title.localeCompare(b.title)),
    [data, specificationId]
  );
  const selectedCriterion = criteria.find((c) => c.id === criterionId);

  useEffect(() => {
    if (criterionId && !criteria.some((c) => c.id === criterionId)) setCriterionId("");
  }, [criteria, criterionId]);

  const runGeneration = async () => {
    if (!specificationId || !criterionId || selectedCriterion?.verification_status !== "verified") return;
    setBusy(true);
    setError("");
    setResult(null);
    try {
      const response = await generate({
        data: {
          specificationId,
          criterionId,
          topicId: topicId || undefined,
          brief: brief.trim() || undefined
        }
      });
      setResult({ ...response, humanStatus: "pending" });
      await queryClient.invalidateQueries({ queryKey: ["teaching-studio-options"] });
    } catch (e) {
      setError(e?.message || "The draft could not be generated. No content was published.");
    } finally {
      setBusy(false);
    }
  };

  const recordDecision = async (decision) => {
    if (!result?.draftId || result.humanStatus !== "pending") return;
    setDecisionBusy(true);
    setError("");
    try {
      const response = await decide({ data: { draftId: result.draftId, decision } });
      setResult((current) => ({ ...current, humanStatus: response.human_status, status: response.status }));
      await queryClient.invalidateQueries({ queryKey: ["teaching-studio-options"] });
    } catch (e) {
      setError(e?.message || "The decision could not be saved.");
    } finally {
      setDecisionBusy(false);
    }
  };

  if (isLoading || !data) {
    return <div className="flex h-40 items-center justify-center"><Loader2 className="h-5 w-5 animate-spin text-slate-400" /></div>;
  }

  const specLabel = (spec) => [spec.subject_name, spec.awarding_body, spec.code].filter(Boolean).join(" — ");

  return (
    <div className="space-y-5">
      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"><Sparkles className="h-5 w-5" /></span>
          <div>
            <h2 className="text-[1.0625rem] font-semibold text-slate-900">AI Teaching Studio</h2>
            <p className="mt-1 max-w-3xl text-[0.8125rem] leading-relaxed text-slate-600">
              Generate a complete lesson from a verified specification criterion. GPT-6 Astra creates the teaching; GPT-6 Sol independently reviews it. Every result remains an unpublished draft until a human reviews it.
            </p>
          </div>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <label className="block">
            <span className="label-meta">Specification</span>
            <select value={specificationId} onChange={(e) => { setSpecificationId(e.target.value); setCriterionId(""); setTopicId(""); setResult(null); }} className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-[0.8125rem]">
              {data.specifications.map((s) => <option key={s.id} value={s.id}>{specLabel(s)}</option>)}
            </select>
          </label>
          <label className="block">
            <span className="label-meta">Verified criterion</span>
            <select value={criterionId} onChange={(e) => setCriterionId(e.target.value)} className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-[0.8125rem]">
              <option value="">Choose a criterion</option>
              {criteria.map((c) => <option key={c.id} value={c.id} disabled={c.verification_status !== "verified"}>{c.ref} — {c.title} {c.verification_status !== "verified" ? "(source not verified)" : ""}</option>)}
            </select>
          </label>
          <label className="block sm:col-span-2">
            <span className="label-meta">Existing topic (optional)</span>
            <select value={topicId} onChange={(e) => setTopicId(e.target.value)} className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-[0.8125rem]">
              <option value="">Create a standalone lesson draft</option>
              {topics.map((t) => <option key={t.id} value={t.id}>{t.spec_ref ? t.spec_ref + " · " : ""}{t.title} ({t.status.replace(/_/g, " ")})</option>)}
            </select>
          </label>
          <label className="block sm:col-span-2">
            <span className="label-meta">Additional teaching direction (optional)</span>
            <Textarea value={brief} onChange={(e) => setBrief(e.target.value)} maxLength={1200} rows={3} placeholder="E.g. use a realistic NHS administration scenario and emphasise the practical implications for an administrator." className="mt-1.5" />
          </label>
        </div>

        {selectedCriterion && (
          <div className="mt-3 flex flex-wrap items-center gap-2 rounded-xl bg-slate-50 px-3 py-2 text-[11.5px] text-slate-600">
            <span className="font-semibold text-slate-800">{selectedCriterion.ref}</span>
            <span>{selectedCriterion.target_count} exact official coverage targets</span>
            <span>·</span>
            <span>Specification {selectedCriterion.spec_version}</span>
            <span>·</span>
            <span className={selectedCriterion.verification_status === "verified" ? "font-semibold text-emerald-700" : "font-semibold text-amber-700"}>{selectedCriterion.verification_status.replace(/_/g, " ")}</span>
          </div>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Button onClick={runGeneration} disabled={busy || !selectedCriterion || selectedCriterion.verification_status !== "verified"} className="h-10 rounded-full px-5">
            {busy ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
            {busy ? "Creating and reviewing…" : "Generate teaching draft"}
          </Button>
          <span className="text-[11px] text-slate-500">Limit: 5 generation runs per admin per hour. Uses Astra + Sol AI credits.</span>
        </div>
        {error && <p role="alert" className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-[0.8125rem] text-red-700">{error}</p>}
      </section>

      {result && (
        <section className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500"><FileText className="h-3.5 w-3.5" /> Saved draft · {result.draftId}</div>
                <h2 className="mt-2 text-[1.125rem] font-semibold text-slate-900">{result.title}</h2>
                <p className="mt-1 text-[11.5px] text-slate-500">Generated by {result.models?.generation}; reviewed by {result.models?.review}.</p>
              </div>
              <span className={"rounded-full px-3 py-1.5 text-[11px] font-semibold " + (result.status === "needs_revision" ? "bg-amber-50 text-amber-800" : "bg-blue-50 text-blue-800")}>
                {result.status.replace(/_/g, " ")}
              </span>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl bg-slate-50 p-3"><p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Learning objective</p><p className="mt-1 text-[0.8125rem] text-slate-800">{result.lesson.objective}</p></div>
              <div className="rounded-xl bg-slate-50 p-3"><p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Estimated time</p><p className="mt-1 text-[0.8125rem] text-slate-800">{result.lesson.minutes} minutes</p></div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="flex items-center gap-2 text-[0.9375rem] font-semibold text-slate-900"><Bot className="h-4 w-4 text-primary" /> Independent AI quality review</h3>
            <p className="mt-2 text-[0.8125rem] leading-relaxed text-slate-700">{result.review.summary}</p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {(result.review.criteria || []).map((item, index) => (
                <div key={index} className="rounded-lg border border-slate-100 p-3">
                  <div className="flex items-center justify-between gap-2"><span className="text-[0.75rem] font-semibold text-slate-800">{item.area}</span><span className={"text-[10px] font-semibold " + (item.status === "good" ? "text-emerald-700" : "text-amber-700")}>{item.status.replace(/_/g, " ")}</span></div>
                  <p className="mt-1 text-[11.5px] leading-relaxed text-slate-600">{item.notes}</p>
                </div>
              ))}
            </div>
            {(result.review.unaddressed_targets || []).length > 0 && <div className="mt-3 rounded-lg bg-amber-50 p-3"><p className="text-[11px] font-semibold text-amber-900">Targets needing attention</p><ul className="mt-1 list-disc pl-4 text-[11.5px] text-amber-900">{result.review.unaddressed_targets.map((item, i) => <li key={i}>{item}</li>)}</ul></div>}
            {(result.review.risks || []).length > 0 && <div className="mt-3 rounded-lg bg-slate-50 p-3"><p className="text-[11px] font-semibold text-slate-800">Review notes</p><ul className="mt-1 list-disc pl-4 text-[11.5px] text-slate-600">{result.review.risks.map((item, i) => <li key={i}>{item}</li>)}</ul></div>}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="text-[0.9375rem] font-semibold text-slate-900">Lesson preview</h3>
            <div className="mt-4 space-y-5">
              <div><h4 className="mb-2 text-[0.8125rem] font-semibold text-slate-700">1. Understand</h4><AssistantMessage content={result.lesson.understand} /></div>
              <div><h4 className="mb-2 text-[0.8125rem] font-semibold text-slate-700">2. Worked example</h4><AssistantMessage content={result.lesson.example} /></div>
              <div><h4 className="mb-2 text-[0.8125rem] font-semibold text-slate-700">3. Practise</h4><AssistantMessage content={result.lesson.practise} /></div>
              <div><h4 className="mb-2 text-[0.8125rem] font-semibold text-slate-700">4. Check</h4>{(result.lesson.check || []).map((q, i) => <div key={i} className="mb-3 rounded-xl bg-slate-50 p-3"><p className="text-[0.8125rem] font-semibold text-slate-800">{i + 1}. {q.prompt}</p><ul className="mt-2 list-disc pl-5 text-[0.75rem] text-slate-600">{q.options.map((o, j) => <li key={j}>{o}</li>)}</ul><p className="mt-2 text-[0.75rem] text-emerald-800">Answer: {q.answer}</p><p className="mt-1 text-[0.75rem] text-slate-600">{q.feedback}</p></div>)}</div>
              <div><h4 className="mb-2 text-[0.8125rem] font-semibold text-slate-700">5. Recap</h4><ul className="list-disc space-y-1 pl-5 text-[0.8125rem] text-slate-700">{result.lesson.recap.map((item, i) => <li key={i}>{item}</li>)}</ul></div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="text-[0.9375rem] font-semibold text-slate-900">Requirement-by-requirement coverage</h3>
            <div className="mt-3 divide-y divide-slate-100">
              {result.lesson.coverage_map.map((item, i) => <div key={i} className="py-3"><p className="text-[0.75rem] font-semibold text-slate-900">{item.target}</p><p className="mt-1 text-[11.5px] text-slate-600">{item.lesson_section} · {item.learner_activity} — {item.evidence}</p></div>)}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div><h3 className="text-[0.9375rem] font-semibold text-slate-900">Human decision</h3><p className="mt-1 text-[11.5px] text-slate-600">AI review is advisory. Approval records an educator decision only; it does not add the lesson to a topic or publish it.</p></div>
              {result.humanStatus === "pending" ? (
                <div className="flex gap-2">
                  <Button variant="outline" disabled={decisionBusy} onClick={() => recordDecision("rejected")}><XCircle className="mr-1.5 h-4 w-4" /> Reject</Button>
                  <Button disabled={decisionBusy} onClick={() => recordDecision("approved")}><CheckCircle2 className="mr-1.5 h-4 w-4" /> Approve draft</Button>
                </div>
              ) : <span className="rounded-full bg-slate-100 px-3 py-1.5 text-[11px] font-semibold text-slate-700">Human decision: {result.humanStatus}</span>}
            </div>
          </div>
        </section>
      )}

      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex items-center justify-between gap-3"><div><h2 className="text-[0.9375rem] font-semibold text-slate-900">Recent teaching drafts</h2><p className="mt-1 text-[11.5px] text-slate-500">Admin-only records. Nothing here is student-facing.</p></div><Button variant="outline" size="sm" onClick={() => refetch()}>Refresh</Button></div>
        <div className="mt-3 divide-y divide-slate-100">
          {(data.drafts || []).map((draft) => <div key={draft.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5"><div className="min-w-0"><p className="truncate text-[0.8125rem] font-medium text-slate-800">{draft.criterion_ref} · {draft.title}</p><p className="text-[11px] text-slate-500">{draft.topic_title || "Standalone draft"} · {new Date(draft.created_date).toLocaleString("en-GB")}</p></div><div className="flex gap-2 text-[10px] font-semibold"><span className="rounded bg-slate-100 px-2 py-1 text-slate-600">{draft.status.replace(/_/g, " ")}</span><span className="rounded bg-slate-100 px-2 py-1 text-slate-600">human: {draft.human_status}</span></div></div>)}
          {!data.drafts?.length && <p className="py-3 text-[0.8125rem] text-slate-500">No AI teaching drafts yet.</p>}
        </div>
      </section>
    </div>
  );
}
