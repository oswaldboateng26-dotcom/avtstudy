import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import PageHero from "@/components/site/PageHero";
import SectionHead from "@/components/site/SectionHead";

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
  { title: "Active recall", body: "You retrieve the answer before you see it. Cards force retrieval; notes are there for reference, not for rereading." },
  { title: "Spaced repetition", body: "Each rating sets the next review date. Cards you find hard come back sooner; cards you know move further out." },
  { title: "Interleaving", body: "Mixed practice draws questions from across topics so you practise choosing the right method, as an exam requires." },
  { title: "Practice testing", body: "Low-stakes questions with feedback, before the exam is the one doing the testing." },
  { title: "Feedback and reflection", body: "Every answer explains why, lists the points a strong answer needs, and points to what to review next." },
];

const PROMISES = [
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
          className="inline-flex h-11 items-center rounded-md bg-primary px-5 text-[0.875rem] font-semibold text-ink hover:bg-primary/90"
        >
          Start revising
          <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
        </Link>
      </PageHero>

      <section className="stage py-14 lg:py-16">
        <ol className="border-t border-border">
          {STEPS.map((step, i) => (
            <li key={step.title} className="grid gap-3 border-b border-border py-7 md:grid-cols-[auto_0.9fr_1.1fr] md:gap-10">
              <span className="font-mono text-[11px] font-semibold text-slate-500">0{i + 1}</span>
              <div>
                <h2 className="font-display text-[1.15rem] font-semibold leading-snug tracking-[-0.01em] text-ink">{step.title}</h2>
                <p className="mt-1.5 text-[0.875rem] leading-relaxed text-slate-700">{step.body}</p>
              </div>
              <p className="max-w-xl text-[0.8125rem] leading-relaxed text-slate-500">{step.detail}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-ink">
        <div className="stage py-14 lg:py-16">
          <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-end lg:gap-16">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">The methods behind it</p>
              <h2 className="mt-4 font-display text-[clamp(1.5rem,2.6vw,2.1rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-white">
                Five methods do the work
              </h2>
            </div>
            <p className="max-w-xl text-[0.875rem] leading-relaxed text-slate-300">
              Rereading and highlighting feel productive and are among the least effective ways to revise. These are the
              methods the platform is built around instead.
            </p>
          </div>

          <ol className="mt-10 grid gap-x-10 sm:grid-cols-2">
            {METHODS.map((m, i) => (
              <li key={m.title} className="border-t border-white/15 py-4">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-[11px] font-semibold text-slate-500">0{i + 1}</span>
                  <div>
                    <p className="text-[0.9375rem] font-semibold text-white">{m.title}</p>
                    <p className="mt-1 text-[0.8125rem] leading-relaxed text-slate-300">{m.body}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="stage py-14">
        <SectionHead
          label="What we will not do"
          title="Three things this platform refuses to fake"
          lede="A revision tool is only useful if you can trust what it shows you. These are the lines we hold."
        />
        <div className="mt-10 grid gap-x-10 gap-y-6 sm:grid-cols-3">
          {PROMISES.map((c) => (
            <div key={c.title} className="border-t border-slate-300 pt-4">
              <CheckCircle2 className="h-4 w-4 text-mastery" aria-hidden="true" />
              <p className="mt-2 text-[0.9375rem] font-semibold text-ink">{c.title}</p>
              <p className="mt-1 text-[0.8125rem] leading-relaxed text-slate-600">{c.body}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}