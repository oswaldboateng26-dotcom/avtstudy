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
    accent: "text-primary",
    chip: "bg-primary/10",
  },
  {
    to: "/qualifications/t-level",
    icon: Compass,
    title: "T Levels",
    body: "The full current course list by route, with occupational specialisms, final-enrolment courses and the ones arriving in 2028.",
    accent: "text-vlevel",
    chip: "bg-vlevel/10",
  },
  {
    to: "/qualifications/btec",
    icon: GraduationCap,
    title: "BTEC",
    body: "Nationals and Tech Awards across the subjects we are preparing. Listed so you can see what is planned — all coming soon.",
    accent: "text-deadline",
    chip: "bg-deadline/10",
  },
  {
    to: "/qualifications/v-level",
    icon: Sparkles,
    title: "V Levels",
    body: "Accounting and Finance, Digital Systems and Data, and Education — first teaching September 2027.",
    accent: "text-slate-700",
    chip: "bg-slate-100",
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
      >
        <div className="flex flex-wrap gap-2">
          <Link
            to="/qualifications/a-level"
            className="inline-flex h-11 items-center rounded-full bg-primary px-5 text-[0.875rem] font-semibold text-ink hover:bg-primary/90"
          >
            Browse A Levels
            <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            to="/qualifications/t-level"
            className="inline-flex h-11 items-center rounded-full border border-slate-300 bg-white px-5 text-[0.875rem] font-semibold text-slate-800 hover:border-slate-400"
          >
            Browse T Levels
          </Link>
        </div>
      </PageHero>

      <section className="stage py-12 lg:py-16">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {CARDS.map((c) => {
            const Icon = c.icon;
            return (
              <Link key={c.to} to={c.to} className="card-lift flex flex-col rounded-2xl border border-slate-200 bg-white p-6">
                <span className={"flex h-11 w-11 items-center justify-center rounded-xl " + c.chip + " " + c.accent}>
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="mt-4 text-[1.25rem] font-semibold text-slate-900">{c.title}</h2>
                <p className="mt-2 text-[0.8125rem] leading-relaxed text-slate-600">{c.body}</p>
                <span className="mt-4 flex items-center gap-1.5 text-[0.8125rem] font-semibold text-primary">
                  Open catalogue
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "A Level subjects", value: data?.aLevel ?? "—" },
            { label: "A Level specifications", value: data?.aLevelSpecs ?? "—" },
            { label: "T Level courses", value: data?.tLevel ?? "—" },
            { label: "V Levels planned", value: data?.vLevel ?? "—" },
          ].map((s) => (
            <div key={s.label} className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="font-display text-2xl font-semibold text-slate-900">{s.value}</p>
              <p className="mt-0.5 text-[11.5px] text-slate-500">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-[1.0625rem] font-semibold text-slate-900">How the catalogue is built</h2>
          <div className="mt-3 grid gap-4 sm:grid-cols-3">
            {[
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
            ].map((item) => (
              <div key={item.title}>
                <p className="text-[0.875rem] font-semibold text-slate-900">{item.title}</p>
                <p className="mt-1 text-[0.8125rem] leading-relaxed text-slate-600">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}