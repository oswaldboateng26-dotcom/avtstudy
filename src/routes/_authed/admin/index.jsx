import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { AlertTriangle, BookOpen, CalendarClock, ClipboardCheck, Layers, Loader2 } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { asItems, formatDate } from "@/lib/study";
import { VerificationBadge } from "@/components/app/Badges";

export const Route = createFileRoute("/_authed/admin/")({
  component: AdminOverview,
});

function AdminOverview() {
  const { data, isLoading } = useQuery({
    queryKey: ["admin-overview"],
    queryFn: async () => {
      const [subjectPage, specPage, topicPage, examPage, enrolmentPage, enquiryPage, criterionPage] = await Promise.all([
        base44.entities.Subject.list({ limit: 400 }),
        base44.entities.Specification.list({ limit: 400 }),
        base44.entities.Topic.list({ limit: 500 }),
        base44.entities.ExamEntry.list({ limit: 400 }),
        base44.entities.Enrolment.list({ limit: 500 }),
        base44.entities.Enquiry.list({ sort: "-created_date", limit: 20 }),
        base44.entities.Criterion.list({ limit: 100 }),
      ]);
      const subjects = asItems(subjectPage);
      const specs = asItems(specPage);
      const topics = asItems(topicPage);
      const exams = asItems(examPage);
      const enrolments = asItems(enrolmentPage);

      const byStatus = {};
      topics.forEach((t) => {
        byStatus[t.status] = (byStatus[t.status] || 0) + 1;
      });

      const usage = {};
      enrolments.forEach((e) => {
        usage[e.specification_id] = (usage[e.specification_id] || 0) + 1;
      });
      const popular = specs
        .map((s) => ({ spec: s, count: usage[s.id] || 0 }))
        .filter((x) => x.count > 0)
        .sort((a, b) => b.count - a.count)
        .slice(0, 6);

      return {
        subjects,
        specs,
        topics,
        exams,
        enrolments,
        enquiries: asItems(enquiryPage),
        criteria: asItems(criterionPage),
        byStatus,
        popular,
        needsAttention: topics.filter((t) => ["draft_created", "awaiting_verification", "needs_updating"].includes(t.status)).slice(0, 8),
      };
    },
  });

  if (isLoading || !data) {
    return (
      <div className="flex h-48 items-center justify-center">
        <Loader2 className="h-5 w-5 animate-spin text-slate-400" aria-hidden="true" />
      </div>
    );
  }

  const cards = [
    { label: "Subjects", value: data.subjects.length, icon: BookOpen, to: "/admin/catalogue" },
    { label: "Specifications", value: data.specs.length, icon: Layers, to: "/admin/catalogue" },
    { label: "Topics", value: data.topics.length, icon: BookOpen, to: "/admin/content" },
    { label: "Exam papers", value: data.exams.length, icon: CalendarClock, to: "/admin/exams" },
    { label: "Student enrolments", value: data.enrolments.length, icon: Layers, to: "/admin" },
    { label: "Core criteria", value: data.criteria.length, icon: ClipboardCheck, to: "/admin/coverage" },
  ];

  return (
    <div className="space-y-5">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <Link key={c.label} to={c.to} className="rounded-2xl border border-slate-200 bg-white p-4 hover:border-slate-300">
              <Icon className="h-4 w-4 text-slate-400" aria-hidden="true" />
              <p className="mt-2 font-display text-2xl font-semibold text-slate-900">{c.value}</p>
              <p className="text-[11px] text-slate-500">{c.label}</p>
            </Link>
          );
        })}
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="flex items-center gap-2 text-[0.9375rem] font-semibold text-slate-900">
            <AlertTriangle className="h-4 w-4 text-amber-500" aria-hidden="true" />
            Needs attention
          </h2>
          <p className="mt-1 text-[11.5px] text-slate-500">Topics not yet verified or published.</p>
          <ul className="mt-3 divide-y divide-slate-100">
            {data.needsAttention.map((t) => (
              <li key={t.id} className="flex items-center justify-between gap-2 py-2">
                <div className="min-w-0">
                  <p className="truncate text-[0.8125rem] font-medium text-slate-800">{t.title}</p>
                  <p className="text-[11px] text-slate-500">{t.component_name || "Unassigned component"}</p>
                </div>
                <VerificationBadge status={t.status} />
              </li>
            ))}
            {!data.needsAttention.length && <li className="py-2 text-[0.8125rem] text-slate-500">Everything is verified.</li>}
          </ul>
          <Link to="/admin/content" className="mt-3 inline-block text-[11.5px] font-semibold text-primary hover:underline">
            Open content management
          </Link>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="text-[0.9375rem] font-semibold text-slate-900">Topics by status</h2>
          <ul className="mt-3 space-y-2">
            {Object.entries(data.byStatus).map(([status, count]) => (
              <li key={status} className="flex items-center justify-between gap-2">
                <VerificationBadge status={status} />
                <span className="text-[0.8125rem] font-semibold text-slate-700">{count}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-2">
          <h2 className="text-[0.9375rem] font-semibold text-slate-900">Latest enquiries</h2>
          <p className="mt-1 text-[11.5px] text-slate-500">Messages sent from the contact and schools pages.</p>
          {data.enquiries.length ? (
            <ul className="mt-3 divide-y divide-slate-100">
              {data.enquiries.slice(0, 6).map((e) => (
                <li key={e.id} className="py-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-[0.8125rem] font-semibold text-slate-800">{e.name || e.email}</p>
                    <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                      {e.topic}
                    </span>
                    <span className="text-[11px] text-slate-400">{formatDate(e.created_date)}</span>
                  </div>
                  <p className="mt-0.5 line-clamp-2 text-[11.5px] text-slate-600">{e.message}</p>
                  <p className="text-[11px] text-slate-500">{e.email}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-[0.8125rem] text-slate-500">No enquiries yet.</p>
          )}
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-2">
          <h2 className="text-[0.9375rem] font-semibold text-slate-900">Most studied specifications</h2>
          {data.popular.length ? (
            <ul className="mt-3 divide-y divide-slate-100">
              {data.popular.map(({ spec, count }) => (
                <li key={spec.id} className="flex items-center justify-between gap-2 py-2">
                  <div className="min-w-0">
                    <p className="truncate text-[0.8125rem] font-medium text-slate-800">
                      {spec.subject_name} — {spec.awarding_body}
                      {spec.code ? ` ${spec.code}` : ""}
                    </p>
                    <p className="text-[11px] text-slate-500">{spec.title}</p>
                  </div>
                  <span className="shrink-0 text-[0.8125rem] font-semibold text-slate-700">{count} students</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-[0.8125rem] text-slate-500">No student enrolments yet.</p>
          )}
        </section>
      </div>
    </div>
  );
}