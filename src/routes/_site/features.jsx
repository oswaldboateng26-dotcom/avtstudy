import { createFileRoute, Link } from "@tanstack/react-router";
import {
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
import SectionHead from "@/components/site/SectionHead";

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
    lede: "Retrieval, not rereading. Every tool here makes you produce an answer before it shows you one.",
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
    lede: "What is coming, when it is, and what to do today — without inventing a single date.",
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
          className="inline-flex h-11 items-center rounded-md bg-primary px-5 text-[0.875rem] font-semibold text-ink hover:bg-primary/90"
        >
          Create your account
        </Link>
      </PageHero>

      {GROUPS.map((group, index) => (
        <section
          key={group.title}
          className={index === 0 ? "stage py-14 lg:py-16" : "border-y border-border bg-surface"}
        >
          <div className={index === 0 ? "" : "stage py-14 lg:py-16"}>
            <SectionHead label={`0${index + 1} · ${group.title}`} title={group.title} lede={group.lede} />
            <div className="mt-10 grid gap-x-10 md:grid-cols-2">
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex gap-3.5 border-t border-slate-300 py-5">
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
        </section>
      ))}

      <section className="stage py-14 lg:py-16">
        <div className="grid gap-8 border border-border bg-card p-6 sm:p-8 lg:grid-cols-[auto_1fr] lg:gap-10">
          <MessageSquare className="h-6 w-6 text-slate-400" aria-hidden="true" />
          <div>
            <h2 className="font-display text-[1.25rem] font-semibold tracking-[-0.01em] text-ink">
              The study assistant, scoped to your course
            </h2>
            <p className="mt-2 max-w-3xl text-[0.875rem] leading-relaxed text-slate-600">
              It answers within the subject, specification and topic you have open. Ask for a simpler explanation, a worked
              example, or a test. It is instructed to say when it is unsure rather than invent a specification requirement, and
              it never claims to give an official mark. Conversations are private to your account.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-ink">
        <div className="stage flex flex-col items-start justify-between gap-6 py-14 md:flex-row md:items-center">
          <div className="max-w-xl">
            <h2 className="font-display text-[clamp(1.5rem,2.6vw,2.1rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-white">
              Ready to start with your own specification?
            </h2>
            <p className="mt-3 text-[0.875rem] leading-relaxed text-slate-300">
              Add your subjects and your dashboard is built around them in under a minute.
            </p>
          </div>
          <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row">
            <Link
              to="/register"
              className="inline-flex h-11 items-center justify-center rounded-md bg-primary px-6 text-[0.875rem] font-semibold text-ink hover:bg-primary/90"
            >
              Start revising
            </Link>
            <Link
              to="/login"
              className="inline-flex h-11 items-center justify-center rounded-md border border-white/25 px-6 text-[0.875rem] font-semibold text-white hover:bg-white/10"
            >
              Log in
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}