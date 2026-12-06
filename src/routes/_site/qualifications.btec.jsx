import { createFileRoute, Link } from "@tanstack/react-router";
import { Loader2 } from "lucide-react";
import { useCatalogue } from "@/hooks/useStudy";
import PageHero from "@/components/site/PageHero";
import { Pill } from "@/components/app/Badges";

export const Route = createFileRoute("/_site/qualifications/btec")({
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
        <div className="flex flex-wrap gap-2">
          <Pill className="bg-slate-100 text-slate-600 ring-slate-200">Coming soon</Pill>
          <Link
            to="/qualifications/t-level"
            className="inline-flex h-11 items-center rounded-full bg-primary px-5 text-[0.875rem] font-semibold text-ink hover:bg-primary/90"
          >
            See the open T Level
          </Link>
        </div>
      </PageHero>

      <section className="stage py-10 lg:py-14">
        {isLoading ? (
          <div className="flex h-48 items-center justify-center">
            <Loader2 className="h-5 w-5 animate-spin text-slate-400" aria-hidden="true" />
          </div>
        ) : subjects.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-border bg-card p-6 text-center text-[0.875rem] text-slate-600">
            The BTEC subject list is being recorded.
          </p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {subjects.map((subject) => (
              <div key={subject.id} className="rounded-2xl border border-border bg-card p-5">
                <div className="flex items-start justify-between gap-3">
                  <h2 className="text-[1rem] font-semibold text-slate-900">{subject.name}</h2>
                  <Pill className="shrink-0 bg-slate-100 text-slate-600 ring-slate-200">Coming soon</Pill>
                </div>
                <p className="mt-1 text-[11px] uppercase tracking-wider text-slate-500">{subject.route_area || "BTEC"}</p>
                {subject.summary && (
                  <p className="mt-2 text-[0.8125rem] leading-relaxed text-slate-600">{subject.summary}</p>
                )}
              </div>
            ))}
          </div>
        )}

        <p className="mt-8 text-[0.8125rem] leading-relaxed text-slate-600">
          BTEC is listed so you can see it is planned. Nothing here can be added to an account yet.{" "}
          <Link to="/info/contact" className="font-semibold text-slate-900 underline underline-offset-2">
            Tell us which BTEC course you need
          </Link>{" "}
          — demand decides what is built next.
        </p>
      </section>
    </>
  );
}