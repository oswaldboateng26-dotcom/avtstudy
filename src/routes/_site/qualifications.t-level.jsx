import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Loader2, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useCatalogue } from "@/hooks/useStudy";
import PageHero from "@/components/site/PageHero";
import { AvailabilityBadge, Pill } from "@/components/app/Badges";

export const Route = createFileRoute("/_site/qualifications/t-level")({
  head: () => ({
    meta: [
      { title: "T Level catalogue — routes, courses and specialisms | AVT Study" },
      {
        name: "description",
        content:
          "The T Level catalogue by route, including occupational specialisms, courses in final enrolment and the T Levels arriving in 2028.",
      },
    ],
  }),
  component: TLevelCatalogue,
});

function TLevelCatalogue() {
  const { data, isLoading } = useCatalogue();
  const [search, setSearch] = useState("");

  const allSubjects = (data?.subjects || []).filter((s) => s.qualification_type === "t_level");
  const q = search.trim().toLowerCase();
  const subjects = q
    ? allSubjects.filter((s) => s.name.toLowerCase().includes(q) || (s.route_area || "").toLowerCase().includes(q))
    : allSubjects;
  const routes = Array.from(new Set(subjects.map((s) => s.route_area))).sort();

  return (
    <>
      <PageHero
        eyebrow="T Levels"
        title="Built around the T Level structure, not an A Level one"
        body="A T Level is a core component, an employer-set project and an occupational specialism — not a list of topics borrowed from a related A Level. Each course below shows the specialisms recorded for it and its current enrolment status."
      >
        <div className="flex flex-wrap gap-2">
          <Pill className="bg-emerald-50 text-emerald-800 ring-emerald-200">Available</Pill>
          <Pill className="bg-amber-50 text-amber-800 ring-amber-200">In development</Pill>
          <Pill className="bg-vlevel/10 text-vlevel ring-vlevel/20">Coming soon</Pill>
        </div>
      </PageHero>

      <section className="stage py-10">
        <div className="relative mb-6 max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search T Level courses or routes"
            className="h-11 pl-9"
            aria-label="Search T Level courses"
          />
        </div>

        {isLoading ? (
          <div className="flex h-48 items-center justify-center">
            <Loader2 className="h-5 w-5 animate-spin text-slate-400" aria-hidden="true" />
          </div>
        ) : subjects.length === 0 ? (
          <p className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center text-[0.875rem] text-slate-600">
            No T Level courses match “{search}”.
          </p>
        ) : (
          <div className="space-y-8">
            {routes.map((route) => {
              const courses = subjects.filter((s) => s.route_area === route);
              return (
                <div key={route}>
                  <div className="flex items-center gap-3">
                    <h2 className="text-[1.0625rem] font-semibold text-slate-900">{route}</h2>
                    <span className="h-px flex-1 bg-slate-200" />
                    <span className="text-[11px] font-medium text-slate-500">{courses.length} courses</span>
                  </div>

                  <div className="mt-3 grid gap-3 md:grid-cols-2">
                    {courses.map((course) => {
                      const specs = data.specsBySubject[course.id] || [];
                      const spec = specs[0];
                      const specialisms = spec?.occupational_specialisms || [];
                      return (
                        <div key={course.id} className="rounded-2xl border border-slate-200 bg-white p-5">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="text-[0.9375rem] font-semibold leading-snug text-slate-900">{course.name}</h3>
                            <AvailabilityBadge spec={spec} />
                          </div>

                          {spec && (
                            <p className="mt-1.5 text-[11.5px] text-slate-500">
                              {spec.awarding_body}
                              {spec.code ? ` · ${spec.code}` : ""}
                            </p>
                          )}

                          {specialisms.length > 0 && (
                            <div className="mt-3">
                              <p className="label-meta">Occupational specialisms</p>
                              <ul className="mt-1.5 flex flex-wrap gap-1.5">
                                {specialisms.map((sp) => (
                                  <li key={sp} className="rounded-md bg-slate-100 px-2 py-0.5 text-[10.5px] font-medium text-slate-700">
                                    {sp}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {course.status === "coming_soon" && (
                            <p className="mt-3 rounded-lg bg-vlevel/5 px-3 py-2 text-[11px] leading-relaxed text-vlevel">
                              First teaching September 2028. Not yet open for enrolment.
                            </p>
                          )}

                          {spec?.lifecycle === "final_enrolment" && (
                            <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-[11px] leading-relaxed text-amber-800">
                              Final enrolment only — new students can no longer start this course. Learning resources stay available for
                              students already enrolled.
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-[1.0625rem] font-semibold text-slate-900">About this catalogue</h2>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-[0.875rem] font-semibold text-slate-900">Status is stated, not implied</p>
              <p className="mt-1 text-[0.8125rem] leading-relaxed text-slate-600">
                Courses that are no longer open to new students are marked. Future courses are shown as coming soon and cannot be
                selected as an active qualification.
              </p>
            </div>
            <div>
              <p className="text-[0.875rem] font-semibold text-slate-900">Awarding organisations</p>
              <p className="mt-1 text-[0.8125rem] leading-relaxed text-slate-600">
                T Levels are awarded by different organisations. We record the awarding organisation per course and mark it for
                verification — always confirm against your college&apos;s registration.
              </p>
            </div>
          </div>
          <Link
            to="/register"
            className="mt-5 inline-flex h-10 items-center rounded-full bg-primary px-5 text-[0.8125rem] font-semibold text-white hover:bg-primary/90"
          >
            Add a T Level to your account
          </Link>
        </div>
      </section>
    </>
  );
}