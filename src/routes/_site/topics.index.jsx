import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, Check, Lock } from "lucide-react";

import PreviewCourseCard from "@/components/site/PreviewCourseCard";
import { getPublicPreviewIndex } from "@/lib/preview-fns";

export const Route = createFileRoute("/_site/topics/")({
  // Server-rendered so every preview link is crawlable before any JavaScript.
  loader: () => getPublicPreviewIndex(),
  head: () => ({
    meta: [
      { title: "Free T Level topic previews | AVT Study" },
      {
        name: "description",
        content:
          "Read real T Level revision topics free: objectives, key terms and a sample explanation for Management and Administration, Accounting and Digital T Levels. No account needed.",
      },
    ],
  }),
  component: PreviewHub,
});

const ACCESS = [
  {
    icon: Check,
    title: "Free, no account",
    body: "Each preview topic: the introduction, learning objectives, specification reference, a sample explanation and the key terms.",
  },
  {
    icon: BookOpen,
    title: "Free with an account",
    body: "For open courses, an account gives access to study tools including guided lessons, flashcards, practice and planning.",
  },
  {
    icon: Lock,
    title: "Never public",
    body: "Your progress, answers and marked work stay private to your account. Preview pages carry no student data at all.",
  },
];

function PreviewHub() {
  const { courses, totalTopics } = Route.useLoaderData();
  const openCourses = courses.filter((c) => c.open);

  return (
    <>
      <header className="border-b bg-card"><div className="stage grid items-center gap-8 py-12 lg:grid-cols-[1.35fr_1fr] lg:py-16">
        <div><p className="label-meta">Free topic previews</p>
          <h1 className="my-4 text-4xl font-semibold tracking-[-.05em] sm:text-5xl xl:text-6xl">Learning resources</h1>
          <p className="max-w-xl text-lg text-muted-foreground">Explore T Level topics without signing up. Read an explanation, check key terms and find the reference in your specification.</p>
          <div className="mt-6 flex flex-wrap gap-5 font-semibold underline decoration-primary decoration-2 underline-offset-4"><Link to="/qualifications">Browse qualifications</Link><Link to="/" hash="try">Try an interactive lesson</Link></div>
        </div>
        <dl className="grid grid-cols-3 divide-x divide-support/50 rounded-2xl bg-ink py-7 text-white">
          {[[totalTopics,'Free topics'],[courses.length,'Courses'],[openCourses.length,'Enrolling now']].map(([n,label])=><div className="flex flex-col-reverse items-center justify-end gap-2 px-2 text-center" key={label}><dt className="text-sm">{label}</dt><dd className="text-4xl font-semibold tabular-nums text-sun">{n}</dd></div>)}
        </dl>
      </div></header>
      <section className="stage py-10 lg:py-12">
        {courses.length ? <nav aria-label="Jump to course" className="mb-8 flex flex-wrap items-center gap-3"><span className="label-meta mr-3">Jump to course</span>{courses.map(c=><Link className="rounded-lg border bg-card px-4 py-3 text-sm font-medium hover:border-support" key={c.slug} to="/topics" hash={`course-${c.slug}`}>{c.name}</Link>)}</nav> : <p>No free topic previews are currently listed.</p>}
        <div className="grid items-start gap-6 lg:grid-cols-2">
          {courses.map((course) => (
            <PreviewCourseCard key={course.slug} course={course} />
          ))}
        </div>

        <div className="mt-12 border-t border-border pt-10">
          <h2 className="font-display text-[clamp(1.25rem,2vw,1.6rem)] font-semibold leading-tight tracking-[-0.02em] text-ink">
            What is free, and what an account adds
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {ACCESS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="border border-border bg-card p-5">
                  <Icon className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  <p className="mt-3 text-[0.875rem] font-semibold text-ink">{item.title}</p>
                  <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-slate-600">{item.body}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start gap-3 border border-border bg-card p-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-[0.8125rem] leading-relaxed text-slate-600">
            Studying T Level Management and Administration? Check enrolment status and course details in the T Level catalogue.
          </p>
          <div className="flex shrink-0 flex-wrap gap-2">
            <Link
              to="/register"
              className="inline-flex h-10 items-center rounded-md bg-primary px-4 text-[0.8125rem] font-semibold text-ink hover:bg-primary/90"
            >
              Create an account
            </Link>
            <Link
              to="/qualifications/t-level"
              className="inline-flex h-10 items-center rounded-md border border-border bg-background px-4 text-[0.8125rem] font-semibold text-ink hover:bg-secondary"
            >
              T Level catalogue
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}