import { createFileRoute, Link } from "@tanstack/react-router";
import { GraduationCap, LayoutDashboard, ShieldCheck, Users } from "lucide-react";
import PageHero from "@/components/site/PageHero";
import SectionHead from "@/components/site/SectionHead";
import EnquiryForm from "@/components/site/EnquiryForm";

export const Route = createFileRoute("/_site/for-schools")({
  head: () => ({
    meta: [
      { title: "For schools and colleges | AVT Study" },
      {
        name: "description",
        content:
          "Students can use AVT Study independently in the current beta. Institution accounts for teachers and administrators are being prepared — register your interest.",
      },
    ],
  }),
  component: ForSchools,
});

const POINTS = [
  {
    icon: GraduationCap,
    title: "The right specification",
    body: "Students choose their board and specification code, so the content they see matches what you teach.",
  },
  {
    icon: LayoutDashboard,
    title: "Independent by default",
    body: "No school email is required, and no student data is shared with an institution unless accounts are linked.",
  },
  {
    icon: ShieldCheck,
    title: "Private by design",
    body: "A student's notes, answers, flashcard history and progress are visible only to them.",
  },
  {
    icon: Users,
    title: "Mixed cohorts supported",
    body: "A Levels, T Levels and mixed programmes live in one account — useful for students on combined timetables.",
  },
];

const PLANNED = [
  "Group students into classes and see which specifications they are sitting.",
  "See topic coverage across a class, without reading a student's individual notes.",
  "Set a suggested weekly plan for a class.",
  "Role-based access: teacher, institution administrator, platform administrator.",
];

function ForSchools() {
  return (
    <>
      <PageHero
        eyebrow="For schools and colleges"
        title="Supporting students without adding to your workload"
        body="Students can create their own account today and choose their exact specification. Institution accounts — for teachers, heads of department and administrators — are being prepared."
      >
        <Link
          to="/info/contact"
          className="inline-flex h-11 items-center rounded-md border border-border bg-card px-5 text-[0.875rem] font-semibold text-ink hover:bg-secondary"
        >
          Talk to us
        </Link>
      </PageHero>

      <section className="stage py-14 lg:py-16">
        <div className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {POINTS.map((c) => {
            const Icon = c.icon;
            return (
              <div key={c.title} className="border-t border-border pt-4">
                <Icon className="h-4 w-4 text-slate-400" aria-hidden="true" />
                <h2 className="mt-2 text-[0.9375rem] font-semibold text-ink">{c.title}</h2>
                <p className="mt-1 text-[0.8125rem] leading-relaxed text-slate-600">{c.body}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="stage grid gap-10 py-14 lg:grid-cols-2 lg:gap-16 lg:py-16">
          <div>
            <SectionHead
              label="Next"
              title="What institution accounts will include"
              lede="We are building this next. Nothing below is available yet — we would rather say so than describe a feature that does not exist."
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
        </div>
      </section>
    </>
  );
}