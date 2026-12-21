import { createFileRoute, Link } from "@tanstack/react-router";
import { INFO_PAGES } from '@/lib/siteContent';
import AboutStudy from '@/components/site/AboutStudy';
import ContactStudy from '@/components/site/ContactStudy';
import InfoGuide from '@/components/site/InfoGuide';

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

  if (!Object.hasOwn(INFO_PAGES, page) || !content) {
    return (
      <section className="stage py-20 text-center">
        <h1 className="text-[1.75rem] font-semibold text-slate-900">Page not found</h1>
        <p className="mt-2 text-[0.875rem] text-slate-600">That information page does not exist.</p>
        <Link to="/" className="mt-5 inline-flex h-10 items-center rounded-md bg-primary px-5 text-[0.8125rem] font-semibold text-ink">
          Back to home
        </Link>
      </section>
    );
  }

  const Page = page==='about' ? AboutStudy : page==='contact' ? ContactStudy : InfoGuide;
  const related = {
    safety: ['parents','privacy','contact'], parents:['safety','help','contact'],
    terms:['privacy','accessibility','contact'], privacy:['terms','safety','contact'],
    contact:['help','safety','privacy'], mission:['about','qualification-information'],
    accessibility:['help','contact'], help:['qualification-information','contact'],
  };
  return <>
    <Page key={page} content={content} page={page}/>
    <nav aria-label="Related pages" className="border-t bg-card"><div className="stage flex flex-wrap items-center gap-x-8 gap-y-3 py-7 text-sm font-semibold [&_a:hover]:underline">
      <Link to="/qualifications">Qualifications →</Link><Link to="/topics">Learning resources →</Link>
      {(related[page] || ['mission','contact']).map(item=><Link key={item} to="/info/$page" params={{page:item}}>{['terms','privacy'].includes(item)?INFO_PAGES[item].title:INFO_PAGES[item].eyebrow} →</Link>)}
    </div></nav>
  </>;
}