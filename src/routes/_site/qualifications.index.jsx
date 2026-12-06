import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpenCheck, Compass, GraduationCap, Sparkles } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import { asItems } from "@/lib/study";
import PageHero from "@/components/site/PageHero";

export const Route = createFileRoute("/_site/qualifications/")({
  head: () => ({
    meta: [
      { title: "Qualifications — A Levels, T Levels, BTEC and V Levels | AVT Study" },
      {
        name: "description",
        content:
          "Browse the A Level and T Level catalogue, including awarding organisations and specification codes, and see the first V Levels planned for 2027.",
      },
    ],
  }),
  component: QualificationsOverview,
});

const CARDS = [
  {
    to: "/qualifications/a-level",
    icon: BookOpenCheck,
    title: "A Levels",
    body: "Every subject with the awarding organisations and specification codes we have recorded, so you can choose the exact course you are sitting.",
    status: "Catalogue open",
  },
  {
    to: "/qualifications/t-level",
    icon: Compass,
    title: "T Levels",
    body: "The full current course list by route, with occupational specialisms, final-enrolment courses and the ones arriving in 2028.",
    status: "One course open",
  },
  {
    to: "/qualifications/btec",
    icon: GraduationCap,
    title: "BTEC",
    body: "Nationals and Tech Awards across the subjects we are preparing. Listed so you can see what is planned — all coming soon.",
    status: "Coming soon",
  },
  {
    to: "/qualifications/v-level",
    icon: Sparkles,
    title: "V Levels",
    body: "Accounting and Finance, Digital Systems and Data, and Education — first teaching September 2027.",
    status: "Coming soon",
  },
];

const NOTES = [
  {
    title: "Recorded, not assumed",
    body: "A specification is listed only when we have recorded its awarding organisation and code. Where a subject has fewer specifications, that is because we have not recorded the others yet.",
  },
  {
    title: "Status is visible",
    body: "Each specification shows whether it is open to new students, in final enrolment, or coming soon. Content that is still being written is labelled.",
  },
  {
    title: "Expandable",
    body: "Subjects, specifications, components and topics are all records, so new courses can be added without rebuilding the platform.",
  },
];

function QualificationsOverview() {
  const { data } = useQuery({
    queryKey: ["public-catalogue-counts"],
    staleTime: 1000 * 60 * 10,
    queryFn: async () => {
      const [subjectPage, specPage] = await Promise.all([
        base44.entities.Subject.list({ limit: 400 }),
        base44.entities.Specification.list({ limit: 400 }),
      ]);
      const subjects = asItems(subjectPage);
      const specs = asItems(specPage);
      const count = (type) => subjects.filter((s) => s.qualification_type === type).length;
      const specCount = (type) => specs.filter((s) => s.qualification_type === type).length;
      return {
        aLevel: count("a_level"),
        tLevel: count("t_level"),
        vLevel: count("v_level"),
        aLevelSpecs: specCount("a_level"),
        tLevelSpecs: specCount("t_level"),
      };
    },
  });

  return (
    <>
      <PageHero
        eyebrow="Qualifications"
        title="Pick the qualification. Then the exact specification."
        body="Two students taking “Psychology” can be sitting entirely different courses. The catalogue is organised so you choose your awarding organisation and specification code, and everything you see after that matches that course."
        meta="Specification-level catalogue"
      >
        <Link
          to="/qualifications/a-level"
          className="inline-flex h-10 items-center rounded-md bg-primary px-4 text-[0.8125rem] font-semibold text-ink transition-opacity hover:opacity-90"
        >
          Browse A Levels
          <ArrowRight className="ml-1.5 h-3.5 w-3.5" aria-hidden="true" />
        </Link>
        <Link
          to="/qualifications/t-level"
          className="inline-flex h-10 items-center rounded-md border border-border bg-card px-4 text-[0.8125rem] font-semibold text-ink hover:bg-secondary"
        >
          Browse T Levels
        </Link>
      </PageHero>

      <section className="stage py-12 lg:py-16">
        <div className="border-t border-border">
          {CARDS.map((c) => {
            const Icon = c.icon;
            return (
              <Link
                key={c.to}
                to={c.to}
                className="group grid gap-2 border-b border-border py-6 transition-colors hover:bg-surface sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)_auto] sm:items-start sm:gap-8"
              >
                <div className="flex items-center gap-3">
                  <Icon className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                  <h2 className="font-display text-[1.25rem] font-semibold tracking-[-0.02em] text-ink">{c.title}</h2>
                </div>
                <p className="text-[0.8125rem] leading-relaxed text-slate-600">{c.body}</p>
                <div className="flex items-center gap-3 sm:justify-end">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-slate-500">
                    {c.status}
                  </span>
                  <ArrowRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-ink" aria-hidden="true" />
                </div>
              </Link>
            );
          })}
        </div>

        <dl className="mt-10 grid grid-cols-2 gap-px border border-border bg-border sm:grid-cols-4">
          {[
            { label: "A Level subjects", value: data?.aLevel ?? "—" },
            { label: "A Level specifications", value: data?.aLevelSpecs ?? "—" },
            { label: "T Level courses", value: data?.tLevel ?? "—" },
            { label: "V Levels planned", value: data?.vLevel ?? "—" },
          ].map((s) => (
            <div key={s.label} className="bg-card px-5 py-4">
              <dd className="font-display text-[1.5rem] font-semibold leading-none text-ink">{s.value}</dd>
              <dt className="mt-1.5 text-[11px] leading-snug text-slate-500">{s.label}</dt>
            </div>
          ))}
        </dl>

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">Behind the catalogue</p>
            <h2 className="mt-3 font-display text-[1.5rem] font-semibold leading-tight tracking-[-0.02em] text-ink">
              How the catalogue is built
            </h2>
          </div>
          <div className="border-t border-border">
            {NOTES.map((item) => (
              <div key={item.title} className="border-b border-border py-4">
                <p className="text-[0.875rem] font-semibold text-ink">{item.title}</p>
                <p className="mt-1 text-[0.8125rem] leading-relaxed text-slate-600">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}