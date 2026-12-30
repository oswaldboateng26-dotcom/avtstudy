import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, Check, Lock } from "lucide-react";
import PageHero from "@/components/site/PageHero";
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
    body: "The full teaching notes for every topic, the guided lessons, flashcards and marked practice, and a study plan built from your specification.",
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
      <PageHero
        eyebrow="Free topic previews"
        title="Read the teaching before you create an account"
        body="These are real topics from the courses we are building — the introduction, the learning objectives, the specification reference and a sample of the explanation. Nothing is hidden behind a sign-up form to read."
      >
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.8125rem] text-slate-600">
          <span>
            <strong className="font-semibold text-ink">{totalTopics}</strong> topics readable free
          </span>
          <span>
            <strong className="font-semibold text-ink">{courses.length}</strong> courses
          </span>
          <span>
            <strong className="font-semibold text-ink">{openCourses.length}</strong> enrolling now
          </span>
        </div>
      </PageHero>

      <section className="stage py-10 lg:py-12">
        <div className="grid gap-4 md:grid-cols-2">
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
            Studying T Level Management and Administration now? That course is fully open in controlled beta, with
            lessons, flashcards and marked practice for every topic.
          </p>
          <div className="flex shrink-0 flex-wrap gap-2">
            <Link
              to="/register"
              className="inline-flex h-10 items-center rounded-md bg-action px-4 text-[0.8125rem] font-semibold text-action-foreground hover:bg-action/90"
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