import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpenCheck,
  Brain,
  CalendarClock,
  Flame,
  Layers,
  LineChart,
  MessageSquare,
  Repeat,
  Users,
} from "lucide-react";
import PageHero from "@/components/site/PageHero";

export const Route = createFileRoute("/_site/features")({
  head: () => ({
    meta: [
      { title: "Features — notes, flashcards, practice and exam countdowns | AVT Study" },
      {
        name: "description",
        content:
          "Specification-aligned notes, active recall flashcards with spaced repetition, practice questions with feedback, per-paper exam countdowns, progress tracking and a study assistant.",
      },
    ],
  }),
  component: FeaturesPage,
});

const GROUPS = [
  {
    title: "Learning",
    items: [
      {
        icon: BookOpenCheck,
        title: "Specification-aligned revision",
        body: "Every topic keeps its official title and section reference. You always know where you are in the specification, and which content belongs to your board.",
      },
      {
        icon: Brain,
        title: "Active recall and flashcards",
        body: "Reveal only after you have tried to remember. Rate how it felt and the schedule decides when the card returns.",
      },
      {
        icon: Repeat,
        title: "Spaced repetition",
        body: "Reviews are scheduled from your own performance, not a fixed timetable. Cards you find hard come back sooner.",
      },
      {
        icon: Layers,
        title: "Question practice",
        body: "Multiple choice, short answer, calculation and extended-response questions, each with a model answer, the points a strong answer needs, and an explanation.",
      },
    ],
  },
  {
    title: "Planning",
    items: [
      {
        icon: CalendarClock,
        title: "Paper-specific exam dates",
        body: "Each paper in each series has its own entry. Confirmed, provisional and not-yet-published are clearly distinguished — we never estimate a date.",
      },
      {
        icon: LineChart,
        title: "A dashboard that knows your subjects",
        body: "Your next papers, the topic you were last working on, and today's plan, in one view.",
      },
      {
        icon: Flame,
        title: "Streaks and achievements",
        body: "Earned for revision you actually completed: sessions logged, cards reviewed, questions answered. Off switch included.",
      },
      {
        icon: Users,
        title: "Leaderboards, optional",
        body: "Off by default. If you turn it on, you appear with your study activity — never your notes or your answers.",
      },
    ],
  },
];

function FeaturesPage() {
  return (
    <>
      <PageHero
        eyebrow="Features"
        title="The tools that make revision active"
        body="Reading notes is the easy part. These are the tools that make you retrieve, apply and check your understanding — and then show you what to do next."
      >
        <Link
          to="/register"
          className="inline-flex h-10 items-center rounded-md bg-primary px-4 text-[0.8125rem] font-semibold text-ink transition-opacity hover:opacity-90"
        >
          Create your account
          <ArrowRight className="ml-1.5 h-3.5 w-3.5" aria-hidden="true" />
        </Link>
        <Link
          to="/how-it-works"
          className="inline-flex h-10 items-center rounded-md border border-border bg-card px-4 text-[0.8125rem] font-semibold text-ink hover:bg-secondary"
        >
          See how it works
        </Link>
      </PageHero>

      <section className="stage py-14 lg:py-16">
        {GROUPS.map((group) => (
          <div key={group.title} className="mb-12 last:mb-0">
            <div className="flex items-center gap-3">
              <h2 className="font-display text-[1.0625rem] font-semibold text-ink">{group.title}</h2>
              <span className="h-px flex-1 bg-border" aria-hidden="true" />
            </div>
            <div className="mt-2 grid gap-x-12 md:grid-cols-2">
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex gap-3.5 border-t border-border py-5">
                    <Icon className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                    <div>
                      <h3 className="text-[0.9375rem] font-semibold text-ink">{item.title}</h3>
                      <p className="mt-1 text-[0.8125rem] leading-relaxed text-slate-600">{item.body}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        <div className="flex items-start gap-4 border border-border bg-card p-5 sm:p-6">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-border bg-surface text-ink">
            <MessageSquare className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-display text-[1rem] font-semibold text-ink">The study assistant, scoped to your course</h2>
            <p className="mt-1.5 max-w-3xl text-[0.8125rem] leading-relaxed text-slate-600">
              It answers within the subject, specification and topic you have open. Ask for a simpler explanation, a worked
              example, or a test. It is instructed to say when it is unsure rather than invent a specification requirement, and it
              never claims to give an official mark. Conversations are private to your account.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-6 bg-ink px-6 py-8 sm:flex-row sm:items-center sm:px-10">
          <div>
            <h2 className="font-display text-[1.375rem] font-semibold tracking-[-0.02em] text-white">
              Ready to start with your own specification?
            </h2>
            <p className="mt-2 max-w-md text-[0.8125rem] leading-relaxed text-slate-300">
              Add your subjects and your dashboard is built around them in under a minute.
            </p>
          </div>
          <Link
            to="/register"
            className="inline-flex h-10 shrink-0 items-center rounded-md bg-primary px-5 text-[0.8125rem] font-semibold text-ink"
          >
            Start revising
          </Link>
        </div>
      </section>
    </>
  );
}