import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { Loader2 } from "lucide-react";
import { useCatalogue } from "@/hooks/useStudy";
import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/site/Reveal";
import { Pill } from "@/components/app/Badges";
import { BTEC_ENABLED } from "@/lib/qualifications";

export const Route = createFileRoute("/_site/qualifications/btec")({
  // BTEC is hidden from the student-facing site. The page, its records and its
  // content stay exactly where they are, so setting BTEC_ENABLED back to true
  // restores it without any other change.
  beforeLoad: () => {
    if (!BTEC_ENABLED) throw redirect({ to: "/qualifications" });
  },
  head: () => ({
    meta: [
      { title: "BTEC catalogue — subjects coming soon | AVT Study" },
      {
        name: "description",
        content:
          "The BTEC subjects AVT Study is preparing, listed so students can see what is planned. All BTEC courses are coming soon and not open for enrolment.",
      },
    ],
  }),
  component: BtecCatalogue,
});

function BtecCatalogue() {
  const { data, isLoading } = useCatalogue();
  const subjects = (data?.subjects || []).filter((s) => s.qualification_type === "btec");

  return (
    <>
      <PageHero
        eyebrow="BTEC"
        title="BTEC is planned, not open"
        body="BTEC Nationals and Tech Awards are being mapped against the awarding specifications. Every subject below is coming soon: none can be added to a student account yet, and no lessons are written yet."
      >
        <div className="flex flex-wrap items-center gap-2.5">
          <Pill className="bg-secondary text-slate-600 ring-border">Coming soon</Pill>
          <Link
            to="/qualifications/t-level"
            className="inline-flex h-10 items-center rounded-md bg-primary px-5 text-[0.8125rem] font-semibold text-ink hover:bg-primary/90"
          >
            See the open T Level
          </Link>
        </div>
      </PageHero>

      <section className="stage py-12 lg:py-14">
        {isLoading ? (
          <div className="flex h-48 items-center justify-center">
            <Loader2 className="h-5 w-5 animate-spin text-slate-400" aria-hidden="true" />
          </div>
        ) : subjects.length === 0 ? (
          <p className="border border-dashed border-border bg-card p-6 text-center text-[0.875rem] text-slate-600">
            The BTEC subject list is being recorded.
          </p>
        ) : (
          <div className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {subjects.map((subject, i) => (
              <Reveal key={subject.id} delay={Math.min(i, 6) * 0.05}>
                <div className="border-t border-border py-5">
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="text-[0.9375rem] font-semibold leading-snug text-ink">{subject.name}</h2>
                    <span className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500">Coming soon</span>
                  </div>
                  <p className="mt-1 text-[10.5px] uppercase tracking-[0.13em] text-slate-500">{subject.route_area || "BTEC"}</p>
                  {subject.summary && (
                    <p className="mt-2 text-[0.8125rem] leading-relaxed text-slate-600">{subject.summary}</p>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        )}

        <p className="mt-10 max-w-2xl border-t border-border pt-5 text-[0.8125rem] leading-relaxed text-slate-600">
          BTEC is listed so you can see it is planned. Nothing here can be added to an account yet.{" "}
          <Link to="/info/contact" className="font-semibold text-ink underline underline-offset-2">
            Tell us which BTEC course you need
          </Link>{" "}
          — demand decides what is built next.
        </p>
      </section>
    </>
  );
}