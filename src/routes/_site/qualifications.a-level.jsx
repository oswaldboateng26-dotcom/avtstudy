import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronDown, Loader2, Search } from "lucide-react";
import { useCatalogue } from "@/hooks/useStudy";
import { Input } from "@/components/ui/input";
import PageHero from "@/components/site/PageHero";
import { AvailabilityBadge, SpecPill } from "@/components/app/Badges";

export const Route = createFileRoute("/_site/qualifications/a-level")({
  head: () => ({
    meta: [
      { title: "A Level catalogue — subjects, boards and specification codes | AVT Study" },
      {
        name: "description",
        content:
          "Search every A Level subject in the catalogue and see the awarding organisations and specification codes recorded for each one, including AQA, Pearson Edexcel and OCR.",
      },
    ],
  }),
  component: ALevelCatalogue,
});

function ALevelCatalogue() {
  const { data, isLoading } = useCatalogue();
  const [search, setSearch] = useState("");
  const [board, setBoard] = useState("");

  const subjects = useMemo(() => {
    const list = (data?.subjects || []).filter((s) => s.qualification_type === "a_level");
    const q = search.trim().toLowerCase();
    const filtered = q ? list.filter((s) => s.name.toLowerCase().includes(q)) : list;
    if (!board) return filtered;
    return filtered.filter((s) => (data?.specsBySubject[s.id] || []).some((sp) => sp.awarding_body === board));
  }, [data, search, board]);

  const boards = useMemo(() => {
    const set = new Set();
    (data?.specifications || []).filter((s) => s.qualification_type === "a_level").forEach((s) => set.add(s.awarding_body));
    return Array.from(set).sort();
  }, [data]);

  const totalSpecs = (data?.specifications || []).filter((s) => s.qualification_type === "a_level").length;

  return (
    <>
      <PageHero
        eyebrow="A Levels"
        title="Every subject, with the specification behind it"
        body={`${subjects.length} subjects and ${totalSpecs} recorded specifications. Open a subject to see the awarding organisations and codes we hold — AQA 7357 and OCR H240 are different courses, and you choose the one you are actually sitting.`}
      />

      <section className="stage py-10 lg:py-12">
        <div className="flex flex-col gap-2.5 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search subjects — e.g. Mathematics, Psychology, Geography"
              className="h-11 rounded-md border-border pl-9"
              aria-label="Search A Level subjects"
            />
          </div>
          <select
            value={board}
            onChange={(e) => setBoard(e.target.value)}
            className="h-11 rounded-md border border-border bg-card px-3 text-[0.875rem] focus:border-slate-500 focus:outline-none sm:w-56"
            aria-label="Filter by awarding organisation"
          >
            <option value="">All awarding organisations</option>
            {boards.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>

        {isLoading ? (
          <div className="flex h-48 items-center justify-center">
            <Loader2 className="h-5 w-5 animate-spin text-slate-400" aria-hidden="true" />
          </div>
        ) : subjects.length === 0 ? (
          <div className="mt-6 border border-dashed border-border bg-card p-8 text-center">
            {search || board ? (
              <>
                <p className="text-[0.9375rem] font-semibold text-ink">No subject matches that search</p>
                <p className="mx-auto mt-1 max-w-md text-[0.8125rem] leading-relaxed text-slate-600">
                  Try a different subject name, or clear the filter to see the whole catalogue.
                </p>
              </>
            ) : (
              <>
                <p className="text-[0.9375rem] font-semibold text-ink">A Level revision is coming soon</p>
                <p className="mx-auto mt-1 max-w-md text-[0.8125rem] leading-relaxed text-slate-600">
                  We are building A Level subjects specification by specification. T Level Management and Administration is
                  open now — register and we will tell you the moment your subject opens.
                </p>
                <Link
                  to="/register"
                  className="mt-4 inline-flex h-10 items-center rounded-md bg-primary px-5 text-[0.8125rem] font-semibold text-ink hover:bg-primary/90"
                >
                  Create an account
                </Link>
              </>
            )}
          </div>
        ) : (
          <ul className="mt-6 border-t border-border">
            {subjects.map((subject) => {
              const specs = data.specsBySubject[subject.id] || [];
              return (
                <li key={subject.id} className="border-b border-border">
                  <details className="group">
                    <summary className="flex cursor-pointer list-none items-center gap-3 py-4 transition-colors hover:bg-card">
                      <ChevronDown className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-open:rotate-180" aria-hidden="true" />
                      <div className="min-w-0 flex-1">
                        <p className="text-[0.9375rem] font-semibold text-ink">{subject.name}</p>
                        <p className="text-[11.5px] text-slate-500">
                          {specs.length ? `${specs.length} specification${specs.length === 1 ? "" : "s"} recorded` : "Specifications being added"}
                        </p>
                      </div>
                      <div className="hidden shrink-0 flex-wrap justify-end gap-1 sm:flex">
                        {specs.slice(0, 3).map((s) => (
                          <SpecPill key={s.id} board={s.awarding_body} code={s.code} />
                        ))}
                        {specs.length > 3 && (
                          <span className="rounded-md bg-secondary px-2 py-0.5 text-[11px] font-semibold text-slate-600">
                            +{specs.length - 3}
                          </span>
                        )}
                      </div>
                    </summary>

                    <div className="border-t border-border px-1 py-3 sm:px-7">
                      {specs.length ? (
                        <ul className="space-y-1.5">
                          {specs.map((s) => (
                            <li key={s.id} className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 px-1 py-2 last:border-b-0">
                              <div className="min-w-0">
                                <p className="text-[0.8125rem] font-medium text-ink">
                                  {s.awarding_body}
                                  {s.code ? ` ${s.code}` : ""}
                                </p>
                                <p className="truncate text-[11px] text-slate-500">{s.title}</p>
                              </div>
                              <AvailabilityBadge spec={s} />
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-[0.8125rem] text-slate-600">
                          We have not recorded a specification for this subject yet. It is in the catalogue so it can be added
                          without changing the platform.
                        </p>
                      )}
                      <p className="mt-2 text-[10.5px] text-slate-500">
                        Specification codes are recorded from the awarding organisation&apos;s own publications. Content coverage
                        grows subject by subject.
                      </p>
                    </div>
                  </details>
                </li>
              );
            })}
          </ul>
        )}

        <div className="mt-10 border border-border bg-card p-6">
          <h2 className="text-[1rem] font-semibold text-ink">Which specification am I sitting?</h2>
          <p className="mt-1.5 max-w-2xl text-[0.8125rem] leading-relaxed text-slate-600">
            Your specification code is on your exam entry statement and on your class materials. If you are unsure, ask your
            teacher — choosing the wrong code means the wrong topic order, the wrong papers and the wrong exam dates.
          </p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            <Link
              to="/register"
              className="inline-flex h-10 items-center rounded-md bg-primary px-5 text-[0.8125rem] font-semibold text-ink hover:bg-primary/90"
            >
              Create an account
            </Link>
            <Link
              to="/qualifications/t-level"
              className="inline-flex h-10 items-center rounded-md border border-border bg-card px-5 text-[0.8125rem] font-semibold text-ink hover:bg-secondary"
            >
              Studying a T Level?
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}