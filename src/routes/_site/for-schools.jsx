import { createFileRoute } from "@tanstack/react-router";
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

function ForSchools() {
  return (
    <>
      <PageHero
        eyebrow="For schools and colleges"
        title="Supporting students without adding to your workload"
        body="Students can create their own account today and choose their exact specification. Institution accounts — for teachers, heads of department and administrators — are being prepared."
      />

      <section className="stage py-10">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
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
          ].map((c) => {
            const Icon = c.icon;
            return (
              <div key={c.title} className="rounded-2xl border border-slate-200 bg-white p-5">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <h2 className="mt-3 text-[0.9375rem] font-semibold text-slate-900">{c.title}</h2>
                <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-slate-600">{c.body}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-[1.0625rem] font-semibold text-slate-900">What institution accounts will include</h2>
            <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-slate-600">
              We are building this next. Nothing below is available yet — we would rather say so than describe a feature that does
              not exist.
            </p>
            <ul className="mt-4 space-y-2.5">
              {[
                "Group students into classes and see which specifications they are sitting.",
                "See topic coverage across a class, without reading a student's individual notes.",
                "Set a suggested weekly plan for a class.",
                "Role-based access: teacher, institution administrator, platform administrator.",
              ].map((item) => (
                <li key={item} className="flex gap-2 text-[0.8125rem] leading-relaxed text-slate-700">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-slate-400" aria-hidden="true" />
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