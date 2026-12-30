import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Loader2, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useCatalogue } from "@/hooks/useStudy";
import PageHero from "@/components/site/PageHero";
import { Pill } from "@/components/app/Badges";
import CourseCard from "@/components/site/CourseCard";
import CourseOutline from "@/components/site/CourseOutline";
import { specAvailability } from "@/lib/catalogue";
import { getBetaCourseOutline } from "@/lib/server-fns";
import { getPublicPreviewIndex } from "@/lib/preview-fns";

export const Route = createFileRoute("/_site/qualifications/t-level")({
  // Rendered on the server, so the syllabus is readable (and crawlable) before
  // any client JavaScript runs.
  loader: async () => ({
    outline: await getBetaCourseOutline(),
    previews: await getPublicPreviewIndex(),
  }),
  head: () => ({
    meta: [
      { title: "T Level Management and Administration revision | AVT Study" },
      {
        name: "description",
        content:
          "See the topics mapped to the official specification for T Level Management and Administration (City & Guilds 8715, Specification v1.5), with guided lessons, flashcards and marked practice for each. Other T Levels are recorded but not open for new enrolment.",
      },
    ],
  }),
  component: TLevelCatalogue,
});

function TLevelCatalogue() {
  const { data, isLoading } = useCatalogue();
  const { outline, previews } = Route.useLoaderData();
  const previewByCourse = new Map((previews?.courses || []).map((course) => [course.name.toLowerCase(), course]));
  const [search, setSearch] = useState("");

  // A subject with no specification record is not a course we can list. The
  // unverified "Finance" subject is left out here; its record is untouched, and it
  // returns to this catalogue the moment a specification is recorded against it.
  const allSubjects = (data?.subjects || []).filter(
    (s) => s.qualification_type === "t_level" && ((data?.specsBySubject || {})[s.id] || []).length > 0,
  );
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
          <Pill className="bg-primary/15 text-ink ring-primary/30">Free topic previews</Pill>
        </div>
      </PageHero>

      <section className="stage py-10 lg:py-12">
        <div className="relative mb-8 max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search T Level courses or routes"
            className="h-11 rounded-md border-border pl-9"
            aria-label="Search T Level courses"
          />
        </div>

        {isLoading ? (
          <div className="flex h-48 items-center justify-center">
            <Loader2 className="h-5 w-5 animate-spin text-slate-400" aria-hidden="true" />
          </div>
        ) : subjects.length === 0 ? (
          <p className="border border-dashed border-border bg-card p-6 text-center text-[0.875rem] text-slate-600">
            No T Level courses match “{search}”.
          </p>
        ) : (
          <div className="space-y-10">
            {routes.map((route, i) => {
              const courses = subjects.filter((s) => s.route_area === route);
              return (
                <div
                  key={route}
                  style={{ animationDelay: `${Math.min(i, 6) * 70}ms` }}
                  className="animate-rise"
                >
                  <div className="flex items-center gap-3 border-b border-border pb-2">
                    <h2 className="text-[1rem] font-semibold text-ink">{route || "Other T Levels"}</h2>
                    <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-slate-500">
                      {courses.length} course{courses.length === 1 ? "" : "s"}
                    </span>
                  </div>

                  <div className="mt-4 grid gap-4 md:grid-cols-2">
                    {courses
                      .slice()
                      .sort((a, b) => {
                        const rank = (c) => (specAvailability((data.specsBySubject[c.id] || [])[0]) === "available" ? 0 : 1);
                        return rank(a) - rank(b) || (a.sort_order || 0) - (b.sort_order || 0);
                      })
                      .map((course) => {
                        const specs = data.specsBySubject[course.id] || [];
                        const spec = specs[0];
                        return (
                          <CourseCard
                            key={course.id}
                            name={course.name}
                            spec={spec}
                            summary={course.summary}
                            specialisms={spec?.occupational_specialisms || []}
                            note={
                              course.status === "coming_soon" || !spec
                                ? "Not yet open for enrolment."
                                : spec.lifecycle === "final_enrolment"
                                  ? "Final enrolment only — learning resources stay available for students already enrolled."
                                  : spec.verification_status === "published" && specAvailability(spec) !== "available"
                                    ? `${spec.title} — the qualification record is published. Not open for new enrolment in the beta.`
                                    : null
                            }
                            preview={
                              previewByCourse.has(course.name.toLowerCase())
                                ? { count: previewByCourse.get(course.name.toLowerCase()).topics.length }
                                : null
                            }
                          />
                        );
                      })}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <CourseOutline outline={outline} />

        <div className="mt-10 border border-border bg-card p-6">
          <h2 className="text-[1rem] font-semibold text-ink">About this catalogue</h2>
          <div className="mt-4 grid gap-6 sm:grid-cols-2">
            <div className="border-t border-border pt-3">
              <p className="text-[0.875rem] font-semibold text-ink">Status is stated, not implied</p>
              <p className="mt-1 text-[0.8125rem] leading-relaxed text-slate-600">
                Courses that are no longer open to new students are marked. Future courses are shown as coming soon and cannot be
                selected as an active qualification.
              </p>
            </div>
            <div className="border-t border-border pt-3">
              <p className="text-[0.875rem] font-semibold text-ink">Awarding organisations</p>
              <p className="mt-1 text-[0.8125rem] leading-relaxed text-slate-600">
                T Levels are awarded by different organisations. We record the awarding organisation per course and mark it for
                verification — always confirm against your college&apos;s registration.
              </p>
            </div>
          </div>
          <p className="mt-5 text-[0.8125rem] leading-relaxed text-slate-600">
            Not ready to sign up? Read{" "}
            <Link to="/topics" className="font-semibold text-ink underline decoration-primary decoration-2 underline-offset-4 hover:decoration-ink">
              the free topic previews
            </Link>{" "}
            first — real topics from these courses, readable without an account.
          </p>
          <Link
            to="/register"
            className="mt-4 inline-flex h-10 items-center rounded-md bg-action px-5 text-[0.8125rem] font-semibold text-action-foreground hover:bg-action/90"
          >
            Add a T Level to your account
          </Link>
        </div>
      </section>
    </>
  );
}