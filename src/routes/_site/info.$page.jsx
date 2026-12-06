import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { INFO_PAGES } from "@/lib/siteContent";
import EnquiryForm from "@/components/site/EnquiryForm";

export const Route = createFileRoute("/_site/info/$page")({
  head: () => ({
    meta: [
      { title: "Information | AVT Study" },
      { name: "description", content: "About AVT Study, contact, help, privacy, terms and accessibility information." },
    ],
  }),
  component: InfoPage,
});

function InfoPage() {
  const { page } = Route.useParams();
  const content = INFO_PAGES[page];

  if (!content) {
    return (
      <section className="stage py-20 text-center">
        <h1 className="font-display text-[1.75rem] font-semibold text-ink">Page not found</h1>
        <p className="mt-2 text-[0.875rem] text-slate-600">That information page does not exist.</p>
        <Link
          to="/"
          className="mt-6 inline-flex h-10 items-center rounded-md bg-primary px-4 text-[0.8125rem] font-semibold text-ink"
        >
          Back to home
        </Link>
      </section>
    );
  }

  return (
    <>
      <section className="border-b border-border bg-background">
        <div className="stage py-10 lg:py-14">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-slate-500 hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Home
          </Link>
          <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
            <div className="max-w-3xl">
              <p className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                <span className="h-2 w-2 shrink-0 bg-primary" aria-hidden="true" />
                {content.eyebrow}
              </p>
              <h1 className="mt-5 font-display text-[clamp(2rem,3.8vw,2.85rem)] font-bold leading-[1.03] tracking-[-0.035em] text-ink">
                {content.title}
              </h1>
              <p className="mt-4 max-w-2xl text-[0.9375rem] leading-relaxed text-slate-600">{content.intro}</p>
            </div>
            {content.updated && (
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500 lg:text-right">
                Last updated {content.updated}
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="stage py-12 lg:py-14">
        <div className={content.form ? "grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-14" : "grid gap-10 lg:grid-cols-[0.55fr_1fr] lg:gap-14"}>
          {!content.form && (
            <nav aria-label="On this page" className="hidden lg:block">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">On this page</p>
              <ul className="mt-4 space-y-2 border-l border-border">
                {content.sections.map((section) => (
                  <li key={section.heading} className="pl-3 text-[0.8125rem] leading-snug text-slate-500">
                    {section.heading}
                  </li>
                ))}
              </ul>
            </nav>
          )}

          <div className="max-w-3xl border-t border-border">
            {content.sections.map((section) => (
              <div key={section.heading} className="border-b border-border py-6">
                <h2 className="font-display text-[1.0625rem] font-semibold text-ink">{section.heading}</h2>
                {(section.paragraphs || []).map((p) => (
                  <p key={p} className="mt-2.5 text-[0.875rem] leading-relaxed text-slate-600">
                    {p}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="mt-3 space-y-2">
                    {section.bullets.map((b) => (
                      <li key={b} className="flex gap-3 text-[0.875rem] leading-relaxed text-slate-600">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-primary" aria-hidden="true" />
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>

          {content.form && (
            <div>
              <EnquiryForm topic={content.form.topic} title={content.form.title} />
            </div>
          )}
        </div>
      </section>
    </>
  );
}