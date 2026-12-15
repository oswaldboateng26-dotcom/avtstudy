import { useQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, BookOpen, CalendarClock, ExternalLink, Layers, MessageSquare, Sparkles } from "lucide-react";
import { LoadErrorState, TopicSkeleton } from "@/components/app/Skeletons";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import { asItems, daysUntil, formatDate, progressPercent } from "@/lib/study";
import { filterBySpecialism } from "@/lib/specialisms";
import { QualificationPill, SpecPill, TopicStatusBadge } from "@/components/app/Badges";
import ProgressBar from "@/components/app/ProgressBar";
import ExamCard from "@/components/app/ExamCard";

export const Route = createFileRoute("/_authed/subjects/$enrolmentId")({
  component: SubjectPage,
});

function SubjectPage() {
  const { enrolmentId } = Route.useParams();
  const { user } = useAuth();

  const { data, isLoading } = useQuery({
    queryKey: ["subject", enrolmentId, user?.id],
    enabled: !!user,
    queryFn: async () => {
      const enrolment = await base44.entities.Enrolment.get(enrolmentId);
      const specId = enrolment.specification_id;
      const [componentPage, topicPage, progressPage, examPage, resourcePage, specification] = await Promise.all([
        base44.entities.SpecComponent.filter({ specification_id: specId }, { sort: "sort_order", limit: 40 }),
        base44.entities.Topic.filter({ specification_id: specId }, { sort: "sort_order", limit: 400 }),
        base44.entities.TopicProgress.filter({ enrolment_id: enrolmentId }, { limit: 400 }),
        base44.entities.ExamEntry.filter({ specification_id: specId }, { sort: "sort_order", limit: 40 }),
        base44.entities.OfficialResource.filter({ specification_id: specId }, { limit: 40 }),
        base44.entities.Specification.get(specId).catch(() => null),
      ]);
      return {
        enrolment,
        specification,
        components: asItems(componentPage),
        topics: asItems(topicPage),
        progress: asItems(progressPage),
        exams: asItems(examPage),
        resources: asItems(resourcePage),
      };
    },
  });

  if (isLoading) {
    return <TopicSkeleton />;
  }

  // Loaded but empty: say so rather than spinning, and offer a retry.
  if (!data) {
    return (
      <LoadErrorState
        title="We could not open this subject"
        message="The subject may have moved, or the connection dropped. Try again, then return to My qualifications if it keeps happening."
        onRetry={() => window.location.reload()}
      />
    );
  }

  const { enrolment, specification, components, topics: allTopics, progress, exams, resources } = data;
  const topics = filterBySpecialism(allTopics, [specification].filter(Boolean), [enrolment]);
  const byTopic = {};
  progress.forEach((p) => {
    byTopic[p.topic_id] = p;
  });

  const studied = topics.filter((t) => byTopic[t.id] && byTopic[t.id].status !== "not_started").length;
  const percent = progressPercent(studied, topics.length);

  const nextExam = exams
    .filter((e) => e.exam_date)
    .sort((a, b) => a.exam_date.localeCompare(b.exam_date))[0];

  const groups = components.length
    ? components
        .map((c) => ({ component: c, topics: topics.filter((t) => t.component_id === c.id) }))
        .filter((g) => g.topics.length || topics.length === 0)
    : [{ component: null, topics }];

  const loose = topics.filter((t) => !t.component_id || !components.some((c) => c.id === t.component_id));
  if (loose.length && components.length) groups.push({ component: null, topics: loose });

  return (
    <div className="space-y-6">
      <Link to="/my-qualifications" className="inline-flex items-center gap-1.5 text-[0.8125rem] font-medium text-slate-600 hover:text-slate-900">
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        My subjects
      </Link>

      {/* A soft winter wash behind the hub. The falling snow itself comes from the
          global Snowfall layer, so this page adds no second particle system. */}
      <section className="rounded-2xl border border-slate-200 bg-gradient-to-br from-secondary/70 via-card to-card p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <h1 className="text-[clamp(1.5rem,3vw,2rem)] font-semibold leading-tight text-slate-900">{enrolment.subject_name}</h1>
            <div className="mt-2 flex flex-wrap items-center gap-1.5">
              <QualificationPill type={enrolment.qualification_type} />
              <SpecPill board={enrolment.awarding_body} code={enrolment.spec_code} />
              {enrolment.exam_year && (
                <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600">
                  Exams {enrolment.exam_year}
                </span>
              )}
              {enrolment.occupational_specialism && (
                <span className="rounded-md bg-vlevel/10 px-2 py-0.5 text-[11px] font-semibold text-vlevel">
                  {enrolment.occupational_specialism}
                </span>
              )}
            </div>
            {specification && <p className="mt-2 text-[0.8125rem] text-slate-500">{specification.title}</p>}
          </div>

          <div className="w-full max-w-[240px]">
            {nextExam ? (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                  {nextExam.status === "confirmed" ? "Next paper" : "Next paper — date not yet confirmed"}
                </p>
                <p className="mt-1 text-[0.8125rem] font-semibold text-slate-900">{nextExam.paper}</p>
                <p className="mt-0.5 text-[11.5px] text-slate-500">
                  {nextExam.exam_date ? `${formatDate(nextExam.exam_date)} · in ${daysUntil(nextExam.exam_date)} days` : nextExam.series}
                </p>
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-3">
                <p className="text-[11px] font-medium text-slate-600">No exam entries recorded for this specification yet.</p>
              </div>
            )}
          </div>
        </div>

        <div className="mt-5">
          <div className="flex items-baseline justify-between">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Topics studied</p>
            <p className="text-[0.8125rem] font-semibold text-slate-900">
              {studied} of {topics.length} · {percent}%
            </p>
          </div>
          <ProgressBar value={percent} tone="festive" className="mt-1.5" />
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <Link
            to="/flashcards"
            search={{ enrolment: enrolmentId }}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 text-[0.8125rem] font-semibold text-slate-700 hover:border-slate-300"
          >
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            Flashcards
          </Link>
          <Link
            to="/practice"
            search={{ enrolment: enrolmentId }}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 text-[0.8125rem] font-semibold text-slate-700 hover:border-slate-300"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Practice
          </Link>
          <Link
            to="/assistant"
            search={{ enrolment: enrolmentId }}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 text-[0.8125rem] font-semibold text-slate-700 hover:border-slate-300"
          >
            <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
            Ask about this subject
          </Link>
        </div>
      </section>

      {specification && specification.verification_status !== "published" && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3">
          <p className="text-[0.8125rem] font-semibold text-amber-900">Content status</p>
          <p className="mt-0.5 text-[11.5px] leading-relaxed text-amber-800">
            {specification.content_note || "This specification's content is still being written and checked."}
          </p>
        </div>
      )}

      <div className="space-y-5">
        {groups.map((group, gi) => (
          <section key={group.component?.id || `group-${gi}`} className="rounded-2xl border border-slate-200 bg-white">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-5 py-3.5">
              <div>
                <h2 className="text-[0.9375rem] font-semibold text-slate-900">
                  {group.component ? group.component.name : "All topics"}
                </h2>
                {group.component && (
                  <p className="mt-0.5 text-[11.5px] text-slate-500">
                    {group.component.code ? `${group.component.code} · ` : ""}
                    {group.component.weight || group.component.description}
                  </p>
                )}
              </div>
              <span className="text-[11px] font-medium text-slate-500">{group.topics.length} topics</span>
            </div>

            {group.topics.length === 0 ? (
              <p className="px-5 py-6 text-center text-[0.8125rem] text-slate-500">
                Topics for this component are still being added.
              </p>
            ) : (
              <ul className="divide-y divide-slate-100">
                {group.topics.map((topic) => {
                  const p = byTopic[topic.id];
                  return (
                    <li key={topic.id}>
                      <Link
                        to="/topics/$topicId"
                        params={{ topicId: topic.id }}
                        className="flex items-center gap-3 px-5 py-3.5 transition-colors hover:bg-slate-50"
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
                          <BookOpen className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[0.875rem] font-medium text-slate-900">{topic.title}</p>
                          <p className="truncate text-[11.5px] text-slate-500">
                            {topic.spec_ref ? `${topic.spec_ref} · ` : ""}
                            {topic.summary || "Revision unit in progress"}
                          </p>
                        </div>
                        <div className="hidden shrink-0 sm:block">
                          <TopicStatusBadge status={p?.status || "not_started"} />
                        </div>
                        <ArrowRight className="h-4 w-4 shrink-0 text-slate-300" aria-hidden="true" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        ))}
      </div>

      {(exams.length > 0 || resources.length > 0) && (
        <section className="grid gap-5 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <h2 className="flex items-center gap-2 text-[0.9375rem] font-semibold text-slate-900">
              <CalendarClock className="h-4 w-4 text-slate-400" aria-hidden="true" />
              Exam timetable
            </h2>
            <div className="mt-3 space-y-2">
              {exams.length ? (
                exams.map((exam) => <ExamCard key={exam.id} exam={exam} showSubject={false} />)
              ) : (
                <p className="text-[0.8125rem] text-slate-500">No papers recorded for this specification yet.</p>
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <h2 className="text-[0.9375rem] font-semibold text-slate-900">Official resources</h2>
            <p className="mt-1 text-[11.5px] text-slate-500">
              Published by the awarding organisation. These are official documents, not platform content.
            </p>
            <ul className="mt-3 space-y-2">
              {resources.length ? (
                resources.map((r) => (
                  <li key={r.id}>
                    <a
                      href={r.url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-start justify-between gap-3 rounded-lg border border-slate-200 px-3 py-2.5 hover:border-slate-300"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-[0.8125rem] font-medium text-slate-900">{r.title}</p>
                        <p className="text-[11px] text-slate-500">{r.kind.replace(/_/g, " ")}</p>
                      </div>
                      <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                    </a>
                  </li>
                ))
              ) : (
                <li className="text-[0.8125rem] text-slate-500">Official links are still being recorded for this specification.</li>
              )}
            </ul>
          </div>
        </section>
      )}
    </div>
  );
}