import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Brain, CheckCircle2, ClipboardCheck, Layers, Repeat, Target } from "lucide-react";
import PageHero from "@/components/site/PageHero";

export const Route = createFileRoute("/_site/how-it-works")({
  head: () => ({
    meta: [
      { title: "How it works — from sign-up to your first study session | AVT Study" },
      {
        name: "description",
        content:
          "Four steps: create an account, add your qualifications and specifications, access specification-aligned materials, then revise and track progress.",
      },
    ],
  }),
  component: HowItWorks,
});

const STEPS = [
  {
    title: "Create your account",
    body: "Sign up with any email address. No school or college email is needed, and you can use the platform independently.",
    detail: "You verify your email, set a password, and land in onboarding. Two-factor authentication is available in account settings.",
  },
  {
    title: "Add your qualifications and subjects",
    body: "Choose A Level or T Level, then the subject, the awarding organisation and the exact specification code.",
    detail:
      "Add as many as you study — two A Levels and a T Level is a normal combination here. For T Levels you also choose your occupational specialism. You can add, remove or change subjects at any time.",
  },
  {
    title: "Access specification-aligned materials",
    body: "Your subject opens onto the specification's own structure: components, topics and subtopics, each with its reference.",
    detail:
      "Every topic carries its official title and section reference. Notes, flashcards and questions are attached to that topic — not pooled into a generic subject library.",
  },
  {
    title: "Revise, track progress, prepare for exams",
    body: "Work through active recall and practice questions, and the dashboard keeps your next papers and today's plan in view.",
    detail:
      "Flashcard ratings schedule the next review. Question accuracy moves a topic between learning, needs practice, confident and mastered. Exam dates are added per paper, per series, only from official timetables.",
  },
];

const METHODS = [
  {
    icon: Brain,
    title: "Active recall",
    body: "You retrieve the answer before you see it. Cards force retrieval; notes are there for reference, not for rereading.",
  },
  {
    icon: Repeat,
    title: "Spaced repetition",
    body: "Each rating sets the next review date. Cards you find hard come back sooner; cards you know move further out.",
  },
  {
    icon: Layers,
    title: "Interleaving",
    body: "Mixed practice draws questions from across topics so you practise choosing the right method, as an exam requires.",
  },
  {
    icon: ClipboardCheck,
    title: "Practice testing",
    body: "Low-stakes questions with feedback, before the exam is the one doing the testing.",
  },
  {
    icon: Target,
    title: "Feedback and reflection",
    body: "Every answer explains why, lists the points a strong answer needs, and points to what to review next.",
  },
];

const CLAIMS = [
  { title: "No invented dates", body: "Exam dates come from published timetables. Until then a paper shows as not yet confirmed." },
  { title: "No invented content", body: "Topics without finished notes are labelled, so you know what is still being written." },
  { title: "No fake claims", body: "Progress shows coverage of your specification — never a predicted grade." },
];

function HowItWorks() {
  return (
    <>
      <PageHero
        eyebrow="How it works"
        title="Four steps, then a dashboard that knows what you are sitting"
        body="The platform is built around your specification rather than around a generic subject. That is what makes the topic order, the papers and the exam dates line up with your actual course."
      >
        <Link
          to="/register"
          className="inline-flex h-10 items-center rounded-md bg-primary px-4 text-[0.8125rem] font-semibold text-ink transition-opacity hover:opacity-90"
        >
          Start revising
          <ArrowRight className="ml-1.5 h-3.5 w-3.5" aria-hidden="true" />
        </Link>
        <Link
          to="/qualifications"
          className="inline-flex h-10 items-center rounded-md border border-border bg-card px-4 text-[0.8125rem] font-semibold text-ink hover:bg-secondary"
        >
          Browse qualifications
        </Link>
      </PageHero>

      <section className="stage py-14 lg:py-16">
        <ol className="border-t border-border">
          {STEPS.map((step, i) => (
            <li key={step.title} className="grid gap-2 border-b border-border py-6 sm:grid-cols-[auto_1fr] sm:gap-8">
              <span className="font-mono text-[11px] font-semibold tracking-[0.1em] text-slate-400">
                0{i + 1}
              </span>
              <div className="grid gap-2 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-10">
                <div>
                  <h2 className="font-display text-[1.0625rem] font-semibold text-ink">{step.title}</h2>
                  <p className="mt-1.5 text-[0.875rem] leading-relaxed text-slate-600">{step.body}</p>
                </div>
                <p className="text-[0.8125rem] leading-relaxed text-slate-500">{step.detail}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-12 bg-ink px-6 py-8 sm:px-10">
          <h2 className="font-display text-[1.25rem] font-semibold tracking-[-0.02em] text-white">The methods behind it</h2>
          <p className="mt-2 max-w-2xl text-[0.8125rem] leading-relaxed text-slate-300">
            Rereading and highlighting feel productive and are among the least effective ways to revise. Five methods do the work
            here instead.
          </p>
          <div className="mt-7 grid gap-x-10 sm:grid-cols-2">
            {METHODS.map((m) => {
              const Icon = m.icon;
              return (
                <div key={m.title} className="border-t border-white/15 py-4">
                  <div className="flex items-center gap-2">
                    <Icon className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                    <p className="text-[0.875rem] font-semibold text-white">{m.title}</p>
                  </div>
                  <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-slate-400">{m.body}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid gap-x-10 sm:grid-cols-3">
          {CLAIMS.map((c) => (
            <div key={c.title} className="border-t border-border py-5">
              <CheckCircle2 className="h-4 w-4 text-mastery" aria-hidden="true" />
              <p className="mt-2.5 text-[0.875rem] font-semibold text-ink">{c.title}</p>
              <p className="mt-1 text-[0.8125rem] leading-relaxed text-slate-600">{c.body}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}