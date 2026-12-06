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
          className="inline-flex h-11 items-center rounded-full bg-primary px-5 text-[0.875rem] font-semibold text-white hover:bg-primary/90"
        >
          Create your account
          <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
        </Link>
      </PageHero>

      <section className="stage py-12">
        {GROUPS.map((group) => (
          <div key={group.title} className="mb-10">
            <h2 className="text-[1.0625rem] font-semibold text-slate-900">{group.title}</h2>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="rounded-2xl border border-slate-200 bg-white p-5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="mt-3 text-[0.9375rem] font-semibold text-slate-900">{item.title}</h3>
                    <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-slate-600">{item.body}</p>
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-vlevel/10 text-vlevel">
              <MessageSquare className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-[1.0625rem] font-semibold text-slate-900">The AI study assistant, scoped to your course</h2>
              <p className="mt-1.5 max-w-3xl text-[0.8125rem] leading-relaxed text-slate-600">
                It answers within the subject, specification and topic you have open. Ask for a simpler explanation, a worked
                example, or a test. It is instructed to say when it is unsure rather than invent a specification requirement, and
                it never claims to give an official mark. Conversations are private to your account.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 rounded-2xl bg-slate-900 p-6 text-center sm:p-10">
          <h2 className="text-[1.375rem] font-semibold text-white">Ready to start with your own specification?</h2>
          <p className="mx-auto mt-2 max-w-md text-[0.875rem] leading-relaxed text-slate-300">
            Add your subjects and your dashboard is built around them in under a minute.
          </p>
          <Link
            to="/register"
            className="mt-5 inline-flex h-11 items-center rounded-full bg-white px-6 text-[0.875rem] font-semibold text-slate-900 hover:bg-slate-100"
          >
            Start revising
          </Link>
        </div>
      </section>
    </>
  );
}