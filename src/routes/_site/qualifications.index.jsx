import { createFileRoute, Link } from "@tanstack/react-router";
import LiveDiagramStrip from "@/components/site/LiveDiagrams";
import { ArrowRight } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import { asItems } from "@/lib/study";
import PageHero from "@/components/site/PageHero";
import SectionHead from "@/components/site/SectionHead";
import Reveal from "@/components/site/Reveal";
import { withoutHiddenQualifications } from "@/lib/qualifications";

export const Route = createFileRoute("/_site/qualifications/")({
  head: () => ({
    meta: [
      { title: "Qualifications — A Levels, T Levels and V Levels | AVT Study" },
      {
        name: "description",
        content:
          "Browse the A Level and T Level catalogue, including awarding organisations and specification codes, and see the first V Levels planned.",
      },
    ],
  }),
  component: QualificationsOverview,
});

const CATALOGUES = withoutHiddenQualifications([
  {
    to: "/topics",
    title: "Free topic previews",
    meta: "No account needed",
    body: "Read real topics from the T Level courses we are building — the introduction, objectives, key terms and a sample explanation — before you create an account.",
    status: "Read free",
  },
  {
    to: "/qualifications/a-level",
    title: "A Levels",
    meta: "AQA · Pearson Edexcel · OCR · WJEC · CCEA",
    body: "Every subject with the awarding organisations and specification codes we have recorded, so you can choose the exact course you are sitting.",
    status: "Catalogue open",
  },
  {
    to: "/qualifications/t-level",
    title: "T Levels",
    meta: "Core · Employer-set project · Occupational specialism",
    body: "The full current course list by route, with occupational specialisms, final-enrolment courses and free topic previews you can read without an account.",
    status: "One open · previews free",
  },
  {
    to: "/qualifications/btec",
    title: "BTEC",
    meta: "Nationals · Tech Awards",
    body: "The subjects we are preparing, listed so you can see what is planned. All BTEC courses are coming soon.",
    status: "Coming soon",
  },
  {
    to: "/qualifications/v-level",
    title: "V Levels",
    meta: "First teaching September 2027",
    body: "Accounting and Finance, Digital Systems and Data, and Education — the first three V Levels.",
    status: "Coming soon",
  },
]);

const BUILD_NOTES = [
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

const STRUCTURE = [
  { label: "Qualification type", body: "A Level, T Level or V Level." },
  { label: "Subject", body: "For example Mathematics, or Management and Administration." },
  { label: "Specification", body: "The awarding organisation's course, with its code, version and exam series." },
  { label: "Component", body: "A paper, core component, employer-set project, non-exam assessment or occupational specialism." },
  { label: "Topic and subtopic", body: "The specification's own section titles, with their reference numbers." },
  { label: "Learning content", body: "Notes, flashcards, questions and official resource links attached to a topic." },
];

const STATUSES = [
  { label: "Open to new students", body: "The course is live and can be added to an account." },
  { label: "Final enrolment", body: "No new students, but resources stay for those already enrolled." },
  { label: "Coming soon", body: "Announced but not yet selectable — the topics are still being written." },
  { label: "Closed", body: "No longer available." },
  { label: "Content status", body: "Every topic also shows whether its notes, cards and questions are drafted, awaiting verification or published." },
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
      // A T Level subject with no specification record is not a course we can
      // list, so it is not counted as one either.
      const subjectIdsWithSpecs = new Set(specs.map((s) => s.subject_id).filter(Boolean));
      const tLevelCourses = subjects.filter(
        (s) => s.qualification_type === "t_level" && subjectIdsWithSpecs.has(s.id),
      ).length;
      return {
        aLevel: count("a_level"),
        tLevel: tLevelCourses,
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
        <div className="flex flex-col gap-2.5 sm:flex-row">
          <Link
            to="/qualifications/a-level"
            className="inline-flex h-11 items-center justify-center rounded-md bg-primary px-5 text-[0.875rem] font-semibold text-ink hover:bg-primary/90"
          >
            Browse A Levels
            <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            to="/qualifications/t-level"
            className="inline-flex h-11 items-center justify-center rounded-md border border-border bg-card px-5 text-[0.875rem] font-semibold text-ink hover:bg-secondary"
          >
            Browse T Levels
          </Link>
        </div>
      </PageHero>

      <section className="stage py-14 lg:py-16">
        <div className="border-t border-border">
          {CATALOGUES.map((c, i) => (
            <Reveal key={c.to} delay={i * 0.05}>
            <Link
              to={c.to}
              className="group grid gap-2 border-b border-border py-6 transition-colors hover:bg-card md:grid-cols-[0.9fr_1.8fr_auto] md:items-center md:gap-10"
            >
              <div>
                <p className="font-display text-[1.3rem] font-semibold tracking-[-0.01em] text-ink">{c.title}</p>
                <p className="mt-1 text-[10.5px] font-semibold uppercase tracking-[0.13em] text-slate-500">{c.meta}</p>
              </div>
              <p className="max-w-2xl text-[0.875rem] leading-relaxed text-slate-600">{c.body}</p>
              <span className="flex items-center gap-2 text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-slate-600 md:justify-self-end">
                {c.status}
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </Link>
            </Reveal>
          ))}
        </div>

        <dl className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "A Level subjects", value: data?.aLevel ?? "—" },
            { label: "A Level specifications", value: data?.aLevelSpecs ?? "—" },
            { label: "T Level courses", value: data?.tLevel ?? "—" },
            { label: "V Levels planned", value: data?.vLevel ?? "—" },
          ].map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06}>
              <div className="border-l-2 border-primary/60 pl-4">
                <dt className="font-display text-2xl font-semibold text-ink">{s.value}</dt>
                <dd className="mt-0.5 text-[11.5px] text-slate-500">{s.label}</dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </section>

      <section className="stage py-12">
        <LiveDiagramStrip variant="catalogue" />
      </section>

      <section id="catalogue" className="border-y border-border bg-surface">
        <div className="stage py-14 lg:py-16">
          <SectionHead
            label="How the catalogue is built"
            title="A set of records, not a hard-coded list"
            lede="That is what lets subjects, specifications, components and topics be added without rebuilding the platform — and what lets old content stay identifiable when a specification changes."
          />
          <div className="mt-10 grid gap-x-10 gap-y-6 sm:grid-cols-3">
            {BUILD_NOTES.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.07}>
                <div className="border-t border-slate-300 pt-4">
                  <span className="font-mono text-[11px] font-semibold text-slate-500">0{i + 1}</span>
                  <h3 className="mt-2 text-[0.9375rem] font-semibold text-ink">{item.title}</h3>
                  <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-slate-600">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 grid gap-x-10 gap-y-6 lg:grid-cols-2">
            <Reveal>
              <div>
                <h3 className="text-[0.9375rem] font-semibold text-ink">How a qualification is structured</h3>
                <ul className="mt-3 border-t border-slate-300">
                  {STRUCTURE.map((item) => (
                    <li key={item.label} className="border-b border-slate-300 py-2.5 text-[0.8125rem] leading-relaxed text-slate-700">
                      <strong className="font-semibold text-ink">{item.label}</strong> — {item.body}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div>
                <h3 className="text-[0.9375rem] font-semibold text-ink">Statuses you will see</h3>
                <ul className="mt-3 border-t border-slate-300">
                  {STATUSES.map((item) => (
                    <li key={item.label} className="border-b border-slate-300 py-2.5 text-[0.8125rem] leading-relaxed text-slate-700">
                      <strong className="font-semibold text-ink">{item.label}</strong> — {item.body}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="stage py-12">
        <div className="flex flex-col items-start justify-between gap-5 border border-border bg-card p-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-[1rem] font-semibold text-ink">Not sure which specification you are sitting?</h2>
            <p className="mt-1 max-w-xl text-[0.8125rem] leading-relaxed text-slate-600">
              Your code is on your exam entry statement and your class materials. If it is still unclear, ask your teacher
              before you choose — the wrong code means the wrong topics, papers and exam dates.
            </p>
          </div>
          <a
            href="#catalogue"
            className="inline-flex h-10 shrink-0 items-center rounded-md border border-border bg-card px-4 text-[0.8125rem] font-semibold text-ink hover:bg-secondary"
          >
            How the catalogue works
          </a>
        </div>
      </section>
    </>
  );
}