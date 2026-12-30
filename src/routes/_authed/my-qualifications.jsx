import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Loader2, Plus, Settings2, Sparkles } from "lucide-react";
import { ListSkeleton } from "@/components/app/Skeletons";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/AuthContext";
import { useCatalogue, useStudy } from "@/hooks/useStudy";
import { asItems, progressPercent } from "@/lib/study";
import { filterBySpecialism, missingSpecialism } from "@/lib/specialisms";
import { saveEnrolments } from "@/lib/enrolments";
import SubjectCard from "@/components/app/SubjectCard";
import SpecPicker from "@/components/app/SpecPicker";
import SelectionList from "@/components/app/SelectionList";
import EmptyState from "@/components/app/EmptyState";

export const Route = createFileRoute("/_authed/my-qualifications")({
  component: MyQualificationsPage,
});

const TYPES = [
  { key: "a_level", label: "A Levels" },
  { key: "t_level", label: "T Levels" },
  { key: "v_level", label: "V Levels", disabled: true },
];

function MyQualificationsPage() {
  const { user, enrolments, archivedEnrolments, isLoading } = useStudy();
  const { data: catalogue } = useCatalogue();
  const queryClient = useQueryClient();

  const [editing, setEditing] = useState(false);
  const [type, setType] = useState("t_level");
  const [saving, setSaving] = useState(false);
  const [restoring, setRestoring] = useState(null);
  const [selections, setSelections] = useState([]);

  const specIds = enrolments.map((e) => e.specification_id);

  const { data } = useQuery({
    queryKey: ["my-subjects", user?.id, specIds.join(",")],
    enabled: !!user && enrolments.length > 0,
    queryFn: async () => {
      const [specPage, topicPage, progressPage] = await Promise.all([
        base44.entities.Specification.filter({ id: { $in: specIds } }, { limit: 50 }),
        base44.entities.Topic.filter({ specification_id: { $in: specIds }, status: "published" }, { limit: 400 }),
        base44.entities.TopicProgress.filter({ user_id: user.id }, { limit: 500 }),
      ]);
      const topics = filterBySpecialism(asItems(topicPage), asItems(specPage), enrolments);
      const progress = asItems(progressPage);
      const byTopic = {};
      progress.forEach((p) => {
        byTopic[p.topic_id] = p;
      });
      const stats = {};
      enrolments.forEach((e) => {
        const list = topics.filter((t) => t.specification_id === e.specification_id);
        const studied = list.filter((t) => byTopic[t.id] && byTopic[t.id].status !== "not_started").length;
        stats[e.id] = {
          total: list.length,
          studied,
          remaining: Math.max(0, list.length - studied),
          percent: progressPercent(studied, list.length),
        };
      });
      return stats;
    },
  });

  const startEditing = () => {
    setSelections(
      enrolments.map((e) => ({
        spec: {
          id: e.specification_id,
          subject_name: e.subject_name,
          qualification_type: e.qualification_type,
          awarding_body: e.awarding_body,
          code: e.spec_code,
          title: e.spec_title,
          occupational_specialisms: [],
        },
        examYear: e.exam_year || "2027",
        specialism: e.occupational_specialism || "",
      })),
    );
    setEditing(true);
  };

  const save = async () => {
    setSaving(true);
    try {
      await saveEnrolments(user.id, selections);
      await queryClient.invalidateQueries({ queryKey: ["study"] });
      await queryClient.invalidateQueries({ queryKey: ["dashboard"] });
      await queryClient.invalidateQueries({ queryKey: ["my-subjects"] });
      setEditing(false);
    } finally {
      setSaving(false);
    }
  };

  // Restoring keeps the same enrolment record, so the topics, cards and sessions
  // already recorded against it are picked straight back up.
  const restore = async (enrolment) => {
    setRestoring(enrolment.id);
    try {
      await base44.entities.Enrolment.update(enrolment.id, { status: "active" });
      await queryClient.invalidateQueries({ queryKey: ["study"] });
      await queryClient.invalidateQueries({ queryKey: ["dashboard"] });
      await queryClient.invalidateQueries({ queryKey: ["my-subjects"] });
    } finally {
      setRestoring(null);
    }
  };

  if (isLoading) {
    return <ListSkeleton label="Loading your qualifications" rows={3} />;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-[1.5rem] font-semibold text-slate-900">My qualifications</h1>
          <p className="mt-1 text-[0.875rem] text-slate-600">
            Everything you are studying, with the exact specification for each subject.
          </p>
        </div>
        {!editing && (
          <Button onClick={startEditing} variant="outline" className="h-10 rounded-full">
            <Settings2 className="mr-1.5 h-4 w-4" aria-hidden="true" />
            {enrolments.length ? "Add or edit subjects" : "Add subjects"}
          </Button>
        )}
      </div>

      {editing ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex gap-1.5 rounded-xl bg-slate-100 p-1">
            {TYPES.map((t) => (
              <button
                key={t.key}
                type="button"
                disabled={t.disabled}
                onClick={() => setType(t.key)}
                className={
                  "flex-1 rounded-lg px-3 py-2 text-[0.8125rem] font-semibold transition-colors " +
                  (type === t.key ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-800") +
                  (t.disabled ? " cursor-not-allowed opacity-50" : "")
                }
                title={t.disabled ? "V Levels are not available to select yet — first teaching September 2027" : undefined}
              >
                {t.label}
                {t.disabled && <span className="ml-1 text-[10px] font-bold uppercase">2027</span>}
              </button>
            ))}
          </div>

          <div className="mt-4">
            {catalogue ? (
              <SpecPicker
                qualificationType={type}
                catalogue={catalogue}
                addedIds={selections.map((s) => s.spec.id)}
                onPick={(spec) =>
                  setSelections((s) => [
                    ...s,
                    {
                      spec,
                      examYear: "2027",
                      specialism: spec.occupational_specialisms?.length === 1 ? spec.occupational_specialisms[0] : "",
                    },
                  ])
                }
              />
            ) : (
              <div className="flex justify-center py-8">
                <Loader2 className="h-5 w-5 animate-spin text-slate-400" aria-hidden="true" />
              </div>
            )}
          </div>

          <div className="mt-6 border-t border-slate-200 pt-5">
            <SelectionList selections={selections} onChange={setSelections} />
          </div>

          <div className="mt-5 flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setEditing(false)} className="h-10 rounded-full">
              Cancel
            </Button>
            <Button onClick={save} disabled={saving || missingSpecialism(selections, catalogue)} className="h-10 rounded-full px-5">
              {saving && <Loader2 className="mr-1.5 h-4 w-4 animate-spin" aria-hidden="true" />}
              Save subjects
            </Button>
          </div>
        </div>
      ) : enrolments.length === 0 && archivedEnrolments.length === 0 ? (
        <EmptyState
          icon={Plus}
          title="No subjects yet"
          body="Add the qualifications you are studying — you can mix A Levels and T Levels."
          actionLabel="Add my first subject"
          onAction={startEditing}
        />
      ) : (
        <>
          {enrolments.length > 0 && (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {enrolments.map((e) => (
                <SubjectCard key={e.id} enrolment={e} stats={data?.[e.id]} />
              ))}
            </div>
          )}

          {archivedEnrolments.length > 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-[0.9375rem] font-semibold text-slate-900">Archived qualifications</p>
              <p className="mt-0.5 max-w-2xl text-[0.8125rem] leading-relaxed text-slate-600">
                You removed these. Your topics, flashcards, study sessions and exam results are all kept — restore one to carry
                on exactly where you left off.
              </p>
              <ul className="mt-3 space-y-2">
                {archivedEnrolments.map((e) => (
                  <li
                    key={e.id}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 px-3.5 py-2.5"
                  >
                    <span className="text-[0.875rem] text-slate-800">{e.subject_name}</span>
                    <Button
                      size="sm"
                      variant="outline"
                      className="rounded-full"
                      disabled={restoring === e.id}
                      onClick={() => restore(e)}
                    >
                      {restoring === e.id && <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" aria-hidden="true" />}
                      Restore
                    </Button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-vlevel/10 text-vlevel">
                <Sparkles className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[0.9375rem] font-semibold text-slate-900">V Levels arrive in September 2027</p>
                <p className="mt-0.5 max-w-xl text-[0.8125rem] text-slate-600">
                  Accounting and Finance, Digital Systems and Data, and Education. You can register interest now — they cannot be
                  selected as an active qualification until the specifications are accredited.
                </p>
              </div>
            </div>
            <Button asChild variant="outline" className="shrink-0 rounded-full">
              <Link to="/qualifications/v-level">See V Levels</Link>
            </Button>
          </div>
        </>
      )}
    </div>
  );
}