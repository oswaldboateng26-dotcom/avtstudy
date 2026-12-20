import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { BookOpen, CheckCircle2, ClipboardCheck, Loader2, RefreshCw, ShieldAlert, Sparkles, XCircle } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import { readServerError } from "@/lib/serverError";
import { Button } from "@/components/ui/button";
import Notes from "@/components/app/Notes";
import DraftEvidence from '@/components/admin/DraftEvidence';
import RevisionChanges from '@/components/admin/RevisionChanges';
import {
  decideManagementCourseDraft,
  getManagementCourseDrafts,
  stageManagementCourseDrafts,
} from "@/lib/managementCourseDraftFns";

export const Route = createFileRoute("/_authed/admin/course-drafts")({
  component: ManagementCourseDraftsPage,
});

function ManagementCourseDraftsPage() {
  const { user, isLoadingAuth } = useAuth();
  const queryClient = useQueryClient();
  const isAdmin = user?.role === "admin";
  const getDrafts = useServerFn(getManagementCourseDrafts);
  const stage = useServerFn(stageManagementCourseDrafts);
  const decide = useServerFn(decideManagementCourseDraft);
  const [expanded, setExpanded] = useState({});
  const [notice, setNotice] = useState("");

  const query = useQuery({
    queryKey: ["management-course-drafts"],
    queryFn: () => getDrafts(),
    enabled: isAdmin,
  });

  const stageMutation = useMutation({
    mutationFn: () => stage({ data: {} }),
    onSuccess: async (result) => {
      setNotice(result.message || "Staging finished.");
      await queryClient.invalidateQueries({ queryKey: ["management-course-drafts"] });
    },
  });

  const decisionMutation = useMutation({
    mutationFn: ({ draftId, decision }) => decide({ data: { draftId, decision } }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["management-course-drafts"] });
    },
  });

  const drafts = useMemo(
    () => [...(query.data?.drafts || [])].sort((a, b) => (b.created_date || "").localeCompare(a.created_date || "")),
    [query.data],
  );
  const [selectedRun, setSelectedRun] = useState('');
  const latestRun = selectedRun || drafts[0]?.run_id || "";
  const latest = drafts.filter((draft) => draft.run_id === latestRun);
  const counts = latest.reduce((result, draft) => {
    result[draft.status] = (result[draft.status] || 0) + 1;
    return result;
  }, {});

  const reviewMutation = useMutation({
    mutationFn: async () => (await base44.functions.invoke("review-management-course", { run_id: latestRun })).data,
    onSuccess: async (result) => {
      setNotice(result.message || `Astra and Sol reviewed ${result.reviewed_topics || 0} topics.`);
      await queryClient.invalidateQueries({ queryKey: ["management-course-drafts"] });
    },
  });

  if (isLoadingAuth) return <div className="py-12 text-sm text-muted-foreground">Checking administrator access…</div>;
  if (!isAdmin) {
    return (
      <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-5">
        <ShieldAlert className="mt-0.5 h-5 w-5 text-red-700" aria-hidden="true" />
        <p className="text-sm text-slate-700">This review area is for administrators only.</p>
      </div>
    );
  }

  const error = stageMutation.error || decisionMutation.error || reviewMutation.error || query.error;
  const errorMessage = error ? readServerError(error).message : "";

  return (
    <div className="max-w-5xl space-y-6">
      <header className="space-y-2">
        <div className="flex items-center gap-2 text-sm font-semibold text-primary">
          <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
          Management & Administration · City & Guilds 8715
        </div>
        <h2 className="font-heading text-xl font-semibold text-slate-900">Core course staging and review</h2>
        <p className="max-w-3xl text-sm leading-6 text-muted-foreground">
          Stage the authored core and employer-set project content into a private review area. The quality gate checks
          every lesson and knowledge check before creating drafts. Staging and approval do not update student-facing
          topics, answer records, progress or publication statuses.
        </p>
      </header>

      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-semibold text-slate-900">Stage the complete source course</p>
            <p className="mt-1 text-sm text-muted-foreground">14 topics · 44 lessons · 160 knowledge checks</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              onClick={() => stageMutation.mutate()}
              disabled={stageMutation.isPending}
              className="rounded-full"
            >
              {stageMutation.isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <RefreshCw className="mr-2 h-4 w-4" />}
              {stageMutation.isPending ? "Validating and staging…" : "Stage course for review"}
            </Button>
            <Button
              variant="outline"
              onClick={() => reviewMutation.mutate()}
              disabled={reviewMutation.isPending || !latestRun || !latest.length}
              className="rounded-full"
            >
              {reviewMutation.isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
              {reviewMutation.isPending ? "Running Astra + Sol…" : "Run Astra + Sol review"}
            </Button>
          </div>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">The AI review runs two independent model checks per topic using GPT-6 Astra and GPT-6 Sol. It uses advanced AI integration credits. Results are advisory; human approval is still required, and nothing is imported or published.</p>
        {notice ? <p className="mt-3 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900">{notice}</p> : null}
        {errorMessage ? <p role="alert" className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-900">{errorMessage}</p> : null}
      </section>

      {query.isLoading ? (
        <div className="flex items-center gap-2 py-8 text-sm text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Loading staged course drafts…
        </div>
      ) : query.data?.error ? (
        <p className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">{query.data.error}</p>
      ) : latest.length ? (
        <section className="space-y-3">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <label className="block font-semibold">Review batch
                <select className="mt-1 block w-full max-w-[70vw] rounded-md border bg-card p-2 text-xs" value={latestRun} onChange={e=>{setSelectedRun(e.target.value);setNotice('')}}>
                  {[...new Set(drafts.map(d=>d.run_id))].map(id=><option key={id} value={id}>{id}</option>)}
                </select>
              </label>
            </div>
            <div className="flex gap-2 text-xs">
              <span className="rounded-full bg-amber-50 px-2.5 py-1 text-amber-800">{counts.pending_review || 0} pending</span>
              <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-emerald-800">{counts.approved || 0} approved</span>
              <span className="rounded-full bg-red-50 px-2.5 py-1 text-red-800">{counts.rejected || 0} rejected</span>
            </div>
          </div>

          <DraftEvidence drafts={latest} />
          <div className="space-y-3">
            {latest.map((draft) => {
              const lessons = draft.topic_payload?.lessons || [];
              const checkCount = draft.knowledge_check_count || 0;
              const isOpen = Boolean(expanded[draft.id]);
              return (
                <article key={draft.id} className="rounded-xl border border-slate-200 bg-white p-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-semibold text-primary">{draft.topic_ref}</span>
                        {draft.part_count > 1 ? <span className="text-xs text-muted-foreground">Part {draft.part_index} of {draft.part_count}</span> : null}
                        <Status status={draft.status} />
                      </div>
                      <h4 className="mt-1 font-semibold text-slate-900">{draft.topic_title}</h4>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {draft.lesson_count} lessons · {checkCount} checks · {draft.model_answer_count || 0} model-answer lessons
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Existing topic: {draft.existing_topic_id ? `found · status preserved as ${draft.existing_status}` : "not found · would be created as draft"}
                      </p>
                    </div>
                    <Button variant="outline" size="sm" onClick={() => setExpanded((current) => ({ ...current, [draft.id]: !isOpen }))}>
                      <BookOpen className="mr-1.5 h-4 w-4" aria-hidden="true" />
                      {isOpen ? "Hide lessons" : "Review lessons"}
                    </Button>
                  </div>

                  {isOpen ? (
                    <div className="mt-4 space-y-3 border-t border-slate-100 pt-3">
                      {lessons.map((lesson) => (
                        <div key={lesson.key} className="rounded-lg bg-slate-50 p-3">
                          <p className="text-sm font-semibold text-slate-900">{lesson.key} · {lesson.title}</p>
                          <p className="mt-1 text-sm text-slate-700">{lesson.objective}</p>
                          {draft.topic_payload.editorial_parent && <RevisionChanges lesson={lesson} original={drafts.find(item => item.id === draft.topic_payload.editorial_parent)?.topic_payload?.lessons?.find(item => item.key === lesson.key)} />}
                          <p className="mt-2 text-xs text-muted-foreground">
                            {lesson.minutes} minutes · {lesson.check?.length || 0} checks · {lesson.recap?.length || 0} recap points
                          </p>
                          <details className="mt-2">
                            <summary className="cursor-pointer text-xs font-semibold text-primary">Read teaching and worked example</summary>
                            <div className="mt-2 whitespace-pre-wrap text-xs leading-5 text-slate-700">
                              {lesson.editorial_ref && <p>AVT extension · {lesson.editorial_ref} · Requires review</p>}
                              <Notes>{lesson.understand}</Notes>
                              <Notes>{lesson.example}</Notes>
                              <Notes>{lesson.practise}</Notes>
                              <Notes>{lesson.recap?.map(point => `- ${point}`).join('\n')}</Notes>
                            </div>
                            <ol className="mt-3 space-y-3 text-sm">
                              {lesson.check?.map((q, i) => <li key={i}>
                                <strong>{i + 1}. {q.prompt}</strong>
                                <ol className="ml-5 list-[upper-alpha]">{q.options.map(option => <li key={option}>{option}{option === q.answer && <strong> · Key</strong>}</li>)}</ol>
                                <p className="text-muted-foreground">{q.feedback}</p>
                              </li>)}
                            </ol>
                          </details>
                        </div>
                      ))}
                    </div>
                  ) : null}

                  {draft.review_note ? (
                    <div className="mt-3 rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs leading-5 text-slate-700">
                      <p className="mb-1 font-semibold text-slate-900">Review notes · advisory only</p>
                      <p className="whitespace-pre-wrap">{draft.review_note}</p>
                    </div>
                  ) : null}

                  {draft.status === "pending_review" ? (
                    <div className="mt-3 flex flex-wrap justify-end gap-2 border-t border-slate-100 pt-3">
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={decisionMutation.isPending}
                        onClick={() => decisionMutation.mutate({ draftId: draft.id, decision: "rejected" })}
                      >
                        <XCircle className="mr-1.5 h-4 w-4" aria-hidden="true" /> Reject
                      </Button>
                      <Button
                        size="sm"
                        disabled={decisionMutation.isPending}
                        onClick={() => decisionMutation.mutate({ draftId: draft.id, decision: "approved" })}
                      >
                        <CheckCircle2 className="mr-1.5 h-4 w-4" aria-hidden="true" /> Approve review
                      </Button>
                    </div>
                  ) : draft.status === "approved" ? (
                    <p className="mt-3 border-t border-slate-100 pt-3 text-xs text-emerald-800">
                      Review approved. This records the review decision only; it does not import or publish the topic.
                    </p>
                  ) : (
                    <p className="mt-3 border-t border-slate-100 pt-3 text-xs text-red-800">Rejected for revision. The existing course is unchanged.</p>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      ) : (
        <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center">
          <ClipboardCheck className="mx-auto h-7 w-7 text-slate-400" aria-hidden="true" />
          <p className="mt-2 font-semibold text-slate-900">No course review batch yet</p>
          <p className="mt-1 text-sm text-muted-foreground">Stage the source course to create the private review copies.</p>
        </div>
      )}
    </div>
  );
}

function Status({ status }) {
  const styles = {
    pending_review: "bg-amber-50 text-amber-800",
    approved: "bg-emerald-50 text-emerald-800",
    rejected: "bg-red-50 text-red-800",
  };
  const labels = { pending_review: "Pending review", approved: "Approved", rejected: "Rejected" };
  return <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${styles[status] || "bg-slate-100 text-slate-700"}`}>{labels[status] || status}</span>;
}