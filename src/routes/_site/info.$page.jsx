import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { INFO_PAGES } from "@/lib/siteContent";
import EnquiryForm from "@/components/site/EnquiryForm";
import Reveal from "@/components/site/Reveal";

export const Route = createFileRoute("/_site/info/$page")({
  head: ({ params }) => {
    const content = INFO_PAGES[params.page];
    return {
      meta: [
        { title: content ? `${content.title} | AVT Study` : "Information | AVT Study" },
        {
          name: "description",
          content:
            content?.intro?.slice(0, 158) ||
            "About AVT Study: our mission, safety and safeguarding, parents' portal, contact, help, privacy, terms and accessibility.",
        },
        // An address that does not exist is a dead end, not a page to index.
        ...(content ? [] : [{ name: "robots", content: "noindex" }]),
      ],
    };
  },
  component: InfoPage,
});

function InfoPage() {
  const { page } = Route.useParams();
  const content = INFO_PAGES[page];

  if (!content) {
    return (
      <section className="stage py-20 text-center">
        <h1 className="text-[1.75rem] font-semibold text-slate-900">Page not found</h1>
        <p className="mt-2 text-[0.875rem] text-slate-600">That information page does not exist.</p>
        <Link to="/" className="mt-5 inline-flex h-10 items-center rounded-md bg-action px-5 text-[0.8125rem] font-semibold text-action-foreground">
          Back to home
        </Link>
      </section>
    );
  }

  return (
    <>
      <section className="border-b border-slate-200/70 bg-white">
        <div className="stage py-10 lg:py-14">
          <Link to="/" className="inline-flex items-center gap-1.5 text-[0.8125rem] font-medium text-slate-600 hover:text-slate-900">
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Home
          </Link>
          <p className="label-meta mt-5">{content.eyebrow}</p>
          <h1 className="mt-3 font-display text-[clamp(1.875rem,3.6vw,2.75rem)] font-bold leading-[1.08] tracking-[-0.02em] text-slate-900">
            {content.title}
          </h1>
          <p className="mt-4 max-w-2xl text-[0.9375rem] leading-relaxed text-slate-600">{content.intro}</p>
          {content.updated && (
            <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
              Last updated {content.updated}
            </p>
          )}
        </div>
      </section>

      <section className="stage py-10">
        <div className={content.form ? "grid gap-8 lg:grid-cols-[1.2fr_1fr]" : "max-w-3xl"}>
          <div className="space-y-7">
            {content.sections.map((section, i) => (
              <Reveal key={section.heading} delay={Math.min(i, 4) * 0.05}>
                <h2 className="text-[1.0625rem] font-semibold text-slate-900">{section.heading}</h2>
                {(section.paragraphs || []).map((p) => (
                  <p key={p} className="mt-2 text-[0.875rem] leading-relaxed text-slate-600">
                    {p}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="mt-2 space-y-1.5">
                    {section.bullets.map((b) => (
                      <li key={b} className="flex gap-2 text-[0.875rem] leading-relaxed text-slate-600">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-slate-400" aria-hidden="true" />
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
              </Reveal>
            ))}

            {content.faq && (
              <Reveal>
                <div>
                  <h2 className="text-[1.0625rem] font-semibold text-slate-900">Common questions</h2>
                  <dl className="mt-3 divide-y divide-border border-t border-border">
                    {content.faq.map((item) => (
                      <div key={item.q} className="py-3">
                        <dt className="text-[0.875rem] font-semibold text-slate-900">{item.q}</dt>
                        <dd className="mt-1 text-[0.875rem] leading-relaxed text-slate-600">{item.a}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </Reveal>
            )}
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