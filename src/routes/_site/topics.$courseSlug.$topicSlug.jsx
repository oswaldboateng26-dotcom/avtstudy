import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowRight, CheckCircle2, Clock, FileText } from "lucide-react";
import TopicPreviewAside from "@/components/site/TopicPreviewAside";
import { getPublicTopicPreview } from "@/lib/preview-fns";
import { metaDescription } from "@/lib/publicTopics";
import { topicSearchTitle } from "@/lib/topicSearchTitles";
import { SITE_URL } from "@/lib/seo";

export const Route = createFileRoute("/_site/topics/$courseSlug/$topicSlug")({
  // The preview is built on the server from whitelisted fields only, so the
  // page is crawlable and carries no student or lesson data.
  loader: async ({ params }) => {
    const preview = await getPublicTopicPreview({
      data: { course: params.courseSlug, topic: params.topicSlug },
    });
    if (!preview) throw notFound();
    return preview;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Free topic preview | AVT Study" }] };
    const { topic, course } = loaderData;
    // Only the browser title changes: a short, searchable title ending in the
    // qualification, so the page is found by T Level students. The heading,
    // text, description and structured data keep their own wording.
    const title = topicSearchTitle(course, topic);
    return {
      meta: [
        { title },
        {
          name: "description",
          content: metaDescription(topic.summary),
        },
        { property: "og:type", content: "article" },
        { property: "og:title", content: title },
      ],
    };
  },
  component: TopicPreviewPage,
});

const markdownComponents = {
  h1: ({ children }) => <h3>{children}</h3>,
  h2: ({ children }) => <h3>{children}</h3>,
  h3: ({ children }) => <h4>{children}</h4>,
  table: ({ children }) => (
    <div className="my-4 w-full overflow-x-auto">
      <table>{children}</table>
    </div>
  ),
};

function TopicPreviewPage() {
  const { course, topic, siblings, sharedWith } = Route.useLoaderData();
  const url = `${SITE_URL}/topics/${course.slug}/${topic.slug}`;
  // A trial topic carries its whole notes; every other topic only its extract.
  const explanation = topic.fullNotes ? topic.notes : topic.sample;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        // Every level is a page that exists: the platform's automatic
        // breadcrumb invents /topics/<course>, which is a 404.
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Free topic previews", item: `${SITE_URL}/topics` },
          { "@type": "ListItem", position: 3, name: topic.title, item: url },
        ],
      },
      {
        "@type": "LearningResource",
        name: topic.title,
        description: topic.summary,
        url,
        inLanguage: "en-GB",
        educationalLevel: "T Level",
        learningResourceType: "Topic preview",
        about: topic.component,
        isPartOf: {
          "@type": "Course",
          name: course.name,
          url: `${SITE_URL}/qualifications/t-level`,
          provider: { "@type": "EducationalOrganization", name: "AVT Study", url: SITE_URL },
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />

      <section className="border-b border-border bg-background">
        <div className="stage py-9 lg:py-12">
          <nav aria-label="Breadcrumb" className="text-[11px] font-medium uppercase tracking-[0.1em] text-slate-500">
            <Link to="/topics" className="hover:text-ink">
              Free topic previews
            </Link>
            <span className="mx-2 text-slate-400" aria-hidden="true">
              /
            </span>
            <span className="text-slate-600">{course.name}</span>
          </nav>

          <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
            {course.name} · {course.awardingBody}
            {course.code ? ` ${course.code}` : ""}
          </p>
          <h1 className="mt-2 max-w-3xl font-display text-[clamp(1.7rem,3vw,2.4rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-ink">
            {topic.title}
          </h1>
          <p className="mt-3 max-w-2xl text-[0.9375rem] leading-relaxed text-slate-600">{topic.summary}</p>

          <dl className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[0.75rem] text-slate-600">
            {topic.specRef && (
              <div className="flex items-center gap-1.5">
                <FileText className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                <dt className="sr-only">Specification reference</dt>
                <dd className="font-medium text-slate-700">{topic.specRef}</dd>
              </div>
            )}
            <div className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              <dt className="sr-only">Study time</dt>
              <dd>About {topic.minutes || 40} minutes</dd>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              <dt className="sr-only">Content status</dt>
              <dd>Written by AVT Study, checked against the specification</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="stage grid gap-10 py-10 lg:grid-cols-[1.6fr_0.85fr] lg:gap-14 lg:py-12">
        <div className="min-w-0">
          {topic.objectives.length > 0 && (
            <div>
              <h2 className="font-display text-[1.15rem] font-semibold tracking-[-0.01em] text-ink">
                What you should be able to do
              </h2>
              <ul className="mt-3 space-y-2">
                {topic.objectives.map((objective) => (
                  <li key={objective} className="flex gap-2.5 text-[0.875rem] leading-relaxed text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-mastery" aria-hidden="true" />
                    <span>{objective}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {explanation && (
            <div className="mt-9">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border pb-2">
                <h2 className="font-display text-[1.15rem] font-semibold tracking-[-0.01em] text-ink">
                  {topic.fullNotes ? "The full explanation" : "A sample of the explanation"}
                </h2>
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-slate-500">
                  {topic.fullNotes ? "Our teaching notes" : "Extract from our notes"}
                </span>
              </div>
              <div className="prose-notes mt-4">
                <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>{explanation}</ReactMarkdown>
              </div>
              <p className="mt-4 border-l-2 border-primary pl-3 text-[0.8125rem] leading-relaxed text-slate-600">
                {topic.fullNotes
                  ? "These are the full teaching notes for this topic. With an account you also get the guided lessons, flashcards and marked practice questions written for it, and a study plan."
                  : "This is the opening of the teaching notes for this topic. With an account you get the rest of them, plus the guided lesson, flashcards and marked practice questions written for it."}
              </p>
            </div>
          )}

          {topic.keyTerms.length > 0 && (
            <div className="mt-9">
              <h2 className="font-display text-[1.15rem] font-semibold tracking-[-0.01em] text-ink">Key terms</h2>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {topic.keyTerms.map((term) => (
                  <li
                    key={term}
                    className="border border-border bg-card px-3 py-2 text-[0.8125rem] leading-relaxed text-slate-700"
                  >
                    {term}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {topic.examTips.length > 0 && (
            <div className="mt-9">
              <h2 className="font-display text-[1.15rem] font-semibold tracking-[-0.01em] text-ink">
                How it is examined
              </h2>
              <ul className="mt-3 space-y-2">
                {topic.examTips.map((tip) => (
                  <li key={tip} className="text-[0.875rem] leading-relaxed text-slate-700">
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-10 border border-border bg-card p-5 sm:p-6">
            <p className="text-[0.9375rem] font-semibold text-ink">
              {course.open ? `Study all of ${course.name}` : `${course.name} is not open for enrolment yet`}
            </p>
            <p className="mt-1.5 max-w-xl text-[0.8125rem] leading-relaxed text-slate-600">
              {course.open
                ? `This topic is one of ${course.topicCount}. Create an account and the whole course opens: lessons, flashcards, marked practice and a plan built around your exam.`
                : `You can read every previewed topic free. Enrolment opens once the course content is complete — the previews stay free either way.`}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link
                to="/register"
                className="inline-flex h-10 items-center gap-1.5 rounded-md bg-action px-4 text-[0.8125rem] font-semibold text-action-foreground hover:bg-action/90"
              >
                {course.open ? "Create an account" : "Register for updates"}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                to="/topics"
                className="inline-flex h-10 items-center rounded-md border border-border bg-background px-4 text-[0.8125rem] font-semibold text-ink hover:bg-secondary"
              >
                Browse every free topic
              </Link>
            </div>
          </div>
        </div>

        <TopicPreviewAside course={course} topic={topic} siblings={siblings} sharedWith={sharedWith} />
      </section>
    </>
  );
}