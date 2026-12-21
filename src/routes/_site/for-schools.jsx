import { createFileRoute, Link } from "@tanstack/react-router";
import LiveDiagramStrip from "@/components/site/LiveDiagrams";
import { GraduationCap, LayoutDashboard, ShieldCheck, Users } from "lucide-react";

import SectionHead from "@/components/site/SectionHead";
import Reveal from "@/components/site/Reveal";
import EnquiryForm from "@/components/site/EnquiryForm";

export const Route = createFileRoute("/_site/for-schools")({
  head: () => ({
    meta: [
      { title: "For schools and colleges | AVT Study" },
      {
        name: "description",
        content:
          "Students can use AVT Study independently in the current beta. Institution accounts for teachers and administrators are being prepared — register your interest, and read how the platform handles safeguarding.",
      },
    ],
  }),
  component: ForSchools,
});

const POINTS = [
  {
    icon: GraduationCap,
    title: "The right specification",
    body: "Students choose their board and specification code, so the content they see matches what you teach — including T Level core, ESP and specialism.",
  },
  {
    icon: LayoutDashboard,
    title: "Independent by default",
    body: "No school email is required, and no student data is shared with an institution unless accounts are linked.",
  },
  {
    icon: ShieldCheck,
    title: "Private and safe by design",
    body: "No public profiles, no messaging between students, no image uploads. Notes and answers are visible only to the student.",
  },
  {
    icon: Users,
    title: "Mixed cohorts supported",
    body: "Students can use one account for multiple qualifications as courses open. Check the catalogue for current availability.",
  },
];

const PLANNED = [
  "Group students into classes and see which specifications they are sitting.",
  "See topic coverage across a class, without reading a student's individual notes.",
  "Set a suggested weekly plan for a class.",
  "Role-based access: teacher, institution administrator, platform administrator.",
];

const SAFEGUARDING = [
  {
    title: "No way to contact a student",
    body: "There are no direct messages, no comment sections and no profiles students can browse. The only optional social feature is a leaderboard, off by default.",
  },
  {
    title: "Data stays with the student",
    body: "We hold an email address and their study data. It is not shared with a school without clear notice, and it is never sold.",
  },
  {
    title: "A route to raise a concern",
    body: "Safeguarding concerns go to hello@avtstudy.co.uk with “safeguarding” in the subject line, acknowledged within two working days.",
  },
];

function ForSchools() {
  return (
    <>
      <header className="bg-ink text-white"><div className="stage grid items-center gap-8 py-14 lg:grid-cols-[1.3fr_1fr] lg:gap-20 lg:py-20">
        <div><p className="text-xs font-semibold uppercase tracking-[.15em] text-sun">For schools and colleges</p>
        <h1 className="mt-5 text-4xl font-semibold leading-[1.08] tracking-[-.045em] sm:text-5xl">Independent revision for your students</h1>
        <p className="mt-6 max-w-xl text-lg text-slate-300">Students can choose an open specification and study independently. Contact us about access for your school or college.</p></div>
        <div className="flex flex-col items-start gap-4 border-l-2 border-primary pl-6 text-foreground sm:pl-9">
          <Link to="/for-schools" hash="interest" className="rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground">Register your school’s interest ↓</Link>
          <Link to="/topics" className="font-semibold text-white hover:underline">Review free learning resources →</Link>
        <div className="flex flex-wrap gap-2.5">
          <Link
            to="/info/contact"
            className="inline-flex h-11 items-center justify-center rounded-md bg-primary px-5 text-[0.875rem] font-semibold text-primary-foreground hover:bg-primary/90"
          >
            Talk to us
          </Link>
          <Link
            to="/info/safety"
            className="inline-flex h-11 items-center justify-center rounded-md border border-border bg-card px-5 text-[0.875rem] font-semibold text-ink hover:bg-secondary"
          >
            Safeguarding overview
          </Link>
        </div>
        </div>
      </div></header>

      <section className="stage py-14 lg:py-16">
        <div className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {POINTS.map((c, i) => {
            const Icon = c.icon;
            return (
              <Reveal key={c.title} delay={i * 0.06}>
                <div className="border-t border-border pt-4">
                  <Icon className="size-8 text-goldbar" aria-hidden="true" />
                  <h2 className="mt-4 text-xl font-semibold">{c.title}</h2>
                  <p className="mt-1 text-[0.8125rem] leading-relaxed text-slate-600">{c.body}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="stage py-12">
        <LiveDiagramStrip variant="cohort" />
      </section>

      <section className="border-y border-border bg-surface">
        <div className="stage py-14 lg:py-16">
          <Reveal>
            <SectionHead
              label="Safeguarding"
              title="What staff usually ask first"
              lede="Students use the platform independently, so the practical questions are about contact, data and what happens if something goes wrong."
            />
          </Reveal>
          <div className="mt-10 grid gap-x-10 gap-y-6 sm:grid-cols-3">
            {SAFEGUARDING.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.07}>
                <div className="border-t border-slate-300 pt-4">
                  <h3 className="text-[0.9375rem] font-semibold text-ink">{item.title}</h3>
                  <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-slate-600">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2}>
            <Link
              to="/info/safety"
              className="mt-7 inline-flex items-center gap-1.5 text-[0.8125rem] font-semibold text-ink hover:underline"
            >
              Read the full safety and safeguarding page
            </Link>
          </Reveal>
        </div>
      </section>

      <section id="interest" className="stage grid items-start gap-10 py-14 lg:grid-cols-2 lg:gap-16 lg:py-16">
        <div>
          <SectionHead
            label="Next"
            title="What institution accounts will include"
            lede="These are our plans for institution access. Contact the team to confirm what is available to your school during the beta."
          />
          <ul className="mt-6 border-t border-slate-300">
            {PLANNED.map((item) => (
              <li key={item} className="border-b border-slate-300 py-3 text-[0.8125rem] leading-relaxed text-slate-700">
                {item}
              </li>
            ))}
          </ul>
        </div>

        <EnquiryForm
          topic="schools"
          title="Register your school's interest"
          description="Tell us which qualifications you teach and we will contact you when institution accounts open."
          roleOptions={[
            { value: "teacher", label: "Teacher" },
            { value: "institution", label: "Head of department or administrator" },
            { value: "other", label: "Something else" },
          ]}
        />
      </section>
    </>
  );
}