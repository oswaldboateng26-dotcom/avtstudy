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
        meta={`${allSubjects.length} courses recorded`}
      >
        <Pill className="bg-mastery/10 text-mastery ring-mastery/25">Available</Pill>
        <Pill className="bg-deadline/10 text-deadline ring-deadline/30">In development</Pill>
        <Pill className="bg-surface text-slate-600 ring-border">Coming soon</Pill>
      </PageHero>

      <section className="stage py-10 lg:py-12">
        <div className="relative mb-8 max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search T Level courses or routes"
            className="h-11 rounded-md border-border bg-card pl-9"
            aria-label="Search T Level courses"
          />
        </div>

        {isLoading ? (
          <div className="flex h-48 items-center justify-center">
            <Loader2 className="h-5 w-5 animate-spin text-slate-400" aria-hidden="true" />
          </div>
        ) : subjects.length === 0 ? (
          <p className="border border-dashed border-slate-300 bg-card p-6 text-center text-[0.875rem] text-slate-600">
            No T Level courses match “{search}”.
          </p>
        ) : (
          <div className="space-y-10">
            {routes.map((route) => {
              const courses = subjects.filter((s) => s.route_area === route);
              return (
                <div key={route}>
                  <div className="flex items-center gap-3 border-b border-border pb-2.5">
                    <h2 className="font-display text-[1.0625rem] font-semibold text-ink">{route}</h2>
                    <span className="h-px flex-1 bg-border" aria-hidden="true" />
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-slate-500">
                      {courses.length} courses
                    </span>
                  </div>

                  <div className="grid gap-x-10 md:grid-cols-2">
                    {courses.map((course) => {
                      const specs = data.specsBySubject[course.id] || [];
                      const spec = specs[0];
                      const specialisms = spec?.occupational_specialisms || [];
                      return (
                        <div key={course.id} className="border-b border-border py-5">
                          <div className="flex items-start justify-between gap-3">
                            <h3 className="font-display text-[0.9375rem] font-semibold leading-snug text-ink">{course.name}</h3>
                            <AvailabilityBadge spec={spec} />
                          </div>

                          {spec && (
                            <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-slate-500">
                              {spec.awarding_body}
                              {spec.code ? ` · ${spec.code}` : ""}
                            </p>
                          )}

                          {specialisms.length > 0 && (
                            <div className="mt-3">
                              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                                Occupational specialisms
                              </p>
                              <ul className="mt-2 flex flex-wrap gap-1.5">
                                {specialisms.map((sp) => (
                                  <li key={sp} className="rounded-sm bg-secondary px-1.5 py-0.5 text-[10.5px] font-medium text-slate-600">
                                    {sp}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {course.status === "coming_soon" && (
                            <p className="mt-3 border-l-2 border-slate-300 pl-3 text-[11px] leading-relaxed text-slate-500">
                              First teaching September 2028. Not yet open for enrolment.
                            </p>
                          )}

                          {spec?.lifecycle === "final_enrolment" && (
                            <p className="mt-3 border-l-2 border-deadline pl-3 text-[11px] leading-relaxed text-slate-600">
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

        <div className="mt-12 grid gap-8 border-t border-border pt-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">About this catalogue</p>
            <h2 className="mt-3 font-display text-[1.375rem] font-semibold leading-tight tracking-[-0.02em] text-ink">
              Status is stated, not implied
            </h2>
            <p className="mt-2 text-[0.8125rem] leading-relaxed text-slate-600">
              Courses that are no longer open to new students are marked. Future courses are shown as coming soon and cannot be
              selected as an active qualification.
            </p>
            <Link
              to="/register"
              className="mt-5 inline-flex h-10 items-center rounded-md bg-primary px-4 text-[0.8125rem] font-semibold text-ink transition-opacity hover:opacity-90"
            >
              Add a T Level to your account
            </Link>
          </div>
          <div className="border-t border-border">
            <div className="border-b border-border py-4">
              <p className="text-[0.875rem] font-semibold text-ink">Awarding organisations</p>
              <p className="mt-1 text-[0.8125rem] leading-relaxed text-slate-600">
                T Levels are awarded by different organisations. We record the awarding organisation per course and mark it for
                verification — always confirm against your college&apos;s registration.
              </p>
            </div>
            <div className="border-b border-border py-4">
              <p className="text-[0.875rem] font-semibold text-ink">What opens first</p>
              <p className="mt-1 text-[0.8125rem] leading-relaxed text-slate-600">
                T Level Management and Administration (City &amp; Guilds 8715) is open in the controlled beta. Every other course is
                listed for visibility only.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}