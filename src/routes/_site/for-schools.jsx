import { createFileRoute, Link } from "@tanstack/react-router";
import { GraduationCap, LayoutDashboard, ShieldCheck, Users } from "lucide-react";
import PageHero from "@/components/site/PageHero";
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

function ForSchools() {
  return (
    <>
      <PageHero
        eyebrow="For schools and colleges"
        title="Supporting students without adding to your workload"
        body="Students can create their own account today and choose their exact specification. Institution accounts — for teachers, heads of department and administrators — are being prepared."
        meta="Institution accounts · In development"
      />

      <section className="stage py-12 lg:py-14">
        <div className="grid gap-x-12 gap-y-0 sm:grid-cols-2">
          {POINTS.map((c) => {
            const Icon = c.icon;
            return (
              <div key={c.title} className="flex gap-3.5 border-t border-border py-5">
                <Icon className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                <div>
                  <h2 className="text-[0.9375rem] font-semibold text-ink">{c.title}</h2>
                  <p className="mt-1 text-[0.8125rem] leading-relaxed text-slate-600">{c.body}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1fr]">
          <div>
            <h2 className="font-display text-[1.125rem] font-semibold text-ink">What institution accounts will include</h2>
            <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-slate-600">
              We are building this next. Nothing below is available yet — we would rather say so than describe a feature that does
              not exist.
            </p>
            <ul className="mt-5 border-t border-border">
              {[
                "Group students into classes and see which specifications they are sitting.",
                "See topic coverage across a class, without reading a student's individual notes.",
                "Set a suggested weekly plan for a class.",
                "Role-based access: teacher, institution administrator, platform administrator.",
              ].map((item) => (
                <li key={item} className="flex gap-3 border-b border-border py-3 text-[0.8125rem] leading-relaxed text-slate-600">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-primary" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[0.8125rem] text-slate-500">
              Students can already use the platform on their own —{" "}
              <Link to="/register" className="font-semibold text-ink underline decoration-primary decoration-2 underline-offset-4">
                create an account
              </Link>
              .
            </p>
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