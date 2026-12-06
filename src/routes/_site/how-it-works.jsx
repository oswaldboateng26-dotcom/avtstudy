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
          className="inline-flex h-11 items-center rounded-full bg-primary px-5 text-[0.875rem] font-semibold text-white hover:bg-primary/90"
        >
          Start revising
          <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
        </Link>
      </PageHero>

      <section className="stage py-12">
        <ol className="space-y-4">
          {STEPS.map((step, i) => (
            <li key={step.title} className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:gap-6">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 font-display text-[0.9375rem] font-bold text-primary">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h2 className="text-[1.125rem] font-semibold text-slate-900">{step.title}</h2>
                  <p className="mt-1.5 text-[0.875rem] leading-relaxed text-slate-700">{step.body}</p>
                  <p className="mt-2 text-[0.8125rem] leading-relaxed text-slate-500">{step.detail}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-10 rounded-2xl bg-slate-900 p-6 sm:p-8">
          <h2 className="text-[1.25rem] font-semibold text-white">The methods behind it</h2>
          <p className="mt-1.5 max-w-2xl text-[0.875rem] leading-relaxed text-slate-300">
            Rereading and highlighting feel productive and are among the least effective ways to revise. Five methods do the work
            here instead.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {METHODS.map((m) => {
              const Icon = m.icon;
              return (
                <div key={m.title} className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                  <div className="flex items-center gap-2">
                    <Icon className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                    <p className="text-[0.875rem] font-semibold text-white">{m.title}</p>
                  </div>
                  <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-slate-300">{m.body}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            { title: "No invented dates", body: "Exam dates come from published timetables. Until then a paper shows as not yet confirmed." },
            { title: "No invented content", body: "Topics without finished notes are labelled, so you know what is still being written." },
            { title: "No fake claims", body: "Progress shows coverage of your specification — never a predicted grade." },
          ].map((c) => (
            <div key={c.title} className="rounded-2xl border border-slate-200 bg-white p-5">
              <CheckCircle2 className="h-4 w-4 text-mastery" aria-hidden="true" />
              <p className="mt-2 text-[0.875rem] font-semibold text-slate-900">{c.title}</p>
              <p className="mt-1 text-[0.8125rem] leading-relaxed text-slate-600">{c.body}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}