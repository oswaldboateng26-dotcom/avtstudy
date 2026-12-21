import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Repeat, Shuffle, Timer } from "lucide-react";

import SectionHead from "@/components/site/SectionHead";
import Reveal from "@/components/site/Reveal";
import DiagramStrip from "@/components/site/Diagrams";
import LiveDiagramStrip from "@/components/site/LiveDiagrams";

export const Route = createFileRoute("/_site/how-it-works")({
  head: () => ({
    meta: [
      { title: "How it works — from sign-up to a plan that runs itself | AVT Study" },
      {
        name: "description",
        content:
          "Four steps: create an account, add your qualifications and specifications, work through retrieval-based lessons and interleaved practice, then let spaced repetition and per-paper exam countdowns keep you on track.",
      },
    ],
  }),
  component: HowItWorks,
});

const STEPS = [
  {
    title: "Create your account",
    body: "Sign up with any email address. No school or college email is needed, and you can use the platform independently.",
    detail:
      "You verify your email, set a password, and land in onboarding. Two-factor authentication is available in account settings.",
  },
  {
    title: "Add your qualifications and subjects",
    body: "Choose T Level or A Level, then the subject, the awarding organisation and the exact specification code.",
    detail:
      "Check availability before choosing a course. For T Levels you also choose your occupational specialism. You can change your subject choices later.",
  },
  {
    title: "Learn by retrieving, not rereading",
    body: "Each topic opens as guided lessons: understand, example, practise, check — with a task you cannot skip past.",
    detail:
      "Flashcards ask before they reveal. Practice mixes topics instead of drilling one, so you rehearse choosing the method as well as using it. Written answers are marked against the points a strong answer needs.",
  },
  {
    title: "Let the schedule do the remembering",
    body: "Spaced repetition decides what comes back and when, while each paper carries its own countdown to exam day.",
    detail:
      "Ratings set the next review date. Question accuracy moves a topic between learning, needs practice, confident and mastered. Exam dates are added per paper, per series, only from official timetables.",
  },
];

const INTERVALS = [
  { day: "Tomorrow", note: "Rated Again" },
  { day: "3 days", note: "Rated Hard" },
  { day: "7 days", note: "Rated Good" },
  { day: "16 days", note: "Rated Good again" },
  { day: "35 days", note: "Rated Easy" },
];

const METHODS = [
  {
    title: "Active recall",
    body: "You retrieve the answer before you see it. Cards force retrieval; notes are there for reference, not for rereading.",
    inProduct: "Every lesson ends in a check. Every card asks first.",
  },
  {
    title: "Spaced repetition",
    body: "Each rating sets the next review date. Cards you find hard come back sooner; cards you know move further out.",
    inProduct: "The review queue is built from your own ratings, not a fixed timetable.",
  },
  {
    title: "Interleaving",
    body: "Practice mixes topics and question types, so you practise choosing the right method the way an exam paper requires.",
    inProduct: "Practice sessions draw across topics — you are never told which topic a question is from.",
  },
  {
    title: "Practice testing",
    body: "Low-stakes questions with feedback, long before the exam is the one doing the testing.",
    inProduct: "Ten multiple-choice questions per session, plus written answers marked against mark points.",
  },
  {
    title: "Feedback and reflection",
    body: "Every answer explains why, lists the points a strong answer needs, and points to what to review next.",
    inProduct: "Marked answers show the marks earned, the points missed, and one thing to fix.",
  },
];

const PROMISES = [
  { title: "No invented dates", body: "Exam dates come from published timetables. Until then a paper shows as not yet confirmed." },
  { title: "No invented content", body: "Topics without finished notes are labelled, so you know what is still being written." },
  { title: "No fake claims", body: "Progress shows coverage of your specification — never a predicted grade." },
];

function HowItWorks() {
  return (
    <>
      <header className="bg-card text-center"><div className="stage py-12 lg:py-16">
        <p className="label-meta">How it works</p>
        <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-semibold leading-tight tracking-[-.05em] sm:text-5xl">From your specification to a study routine</h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">Choose your course so the topics, papers and exam dates on your dashboard match what you’re studying.</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3 font-semibold"><Link to="/register" className="inline-flex items-center gap-3 rounded-lg bg-primary px-6 py-3 text-primary-foreground hover:brightness-105">Start revising <ArrowRight size={18}/></Link><Link to="/topics" className="rounded-lg border border-input px-6 py-3 hover:bg-secondary">Explore free resources</Link></div>
      </div></header>

      <section className="stage py-14 lg:py-16">
        <ol className="border-t border-border">
          {STEPS.map((step, i) => (
            <Reveal
              as="li"
              key={step.title}
              delay={i * 0.06}
              className="group grid gap-3 border-b border-border py-7 md:grid-cols-[auto_0.9fr_1.1fr] md:gap-10"
            >
              <span className="grid size-12 place-items-center rounded-xl bg-ink text-xl font-semibold text-sun">0{i + 1}</span>
              <div>
                <h2 className="font-display text-[1.15rem] font-semibold leading-snug tracking-[-0.01em] text-ink">
                  {step.title}
                </h2>
                <p className="mt-1.5 text-[0.875rem] leading-relaxed text-slate-700">{step.body}</p>
              </div>
              <p className="max-w-xl text-[0.8125rem] leading-relaxed text-slate-500">{step.detail}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* Spaced repetition, shown plainly */}
      <section className="border-y border-border bg-surface">
        <div className="stage py-14 lg:py-16">
          <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-end lg:gap-16">
            <div>
              <p className="label-meta">Spaced repetition</p>
              <h2 className="mt-3 font-display text-[clamp(1.5rem,2.6vw,2.1rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-ink">
                Your rating sets the next review
              </h2>
            </div>
            <p className="max-w-xl text-[0.875rem] leading-relaxed text-slate-600">
              Each rating you give changes that card's interval. Nothing is on a fixed weekly cycle, and nothing is left
              untouched for months because you happened to be confident about it in September.
            </p>
          </div>

          <div className="mt-9 grid gap-3 sm:grid-cols-5">
            {INTERVALS.map((step, i) => (
              <Reveal key={step.day} delay={i * 0.07}>
                <div className="border-t-2 border-primary bg-card px-3 py-3">
                  <div className="flex items-center gap-1.5">
                    <Repeat className="h-3 w-3 text-slate-400" aria-hidden="true" />
                    <p className="text-[0.8125rem] font-semibold text-ink">{step.day}</p>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500">{step.note}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="flex items-start gap-3 rounded-md border border-border bg-card p-4">
              <Shuffle className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
              <div>
                <p className="text-[0.875rem] font-semibold text-ink">Interleaving, not blocking</p>
                <p className="mt-1 text-[0.8125rem] leading-relaxed text-slate-600">
                  Practice mixes topics. It feels less tidy than finishing one topic at a time, and it is what an exam
                  actually asks you to do.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-md border border-border bg-card p-4">
              <Timer className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
              <div>
                <p className="text-[0.875rem] font-semibold text-ink">Built for short sessions</p>
                <p className="mt-1 text-[0.8125rem] leading-relaxed text-slate-600">
                  Your plan is built around the minutes you say you have. Ten minutes that happens beats an hour that does
                  not.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="stage pb-14">
        <LiveDiagramStrip variant="method" className="mb-4" />
        <DiagramStrip />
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
              methods the platform is built around instead — and where each one shows up.
            </p>
          </div>

          <ol className="mt-10 grid gap-x-10 sm:grid-cols-2">
            {METHODS.map((m, i) => (
              <Reveal as="li" key={m.title} delay={i * 0.05} className="border-t border-white/15 py-4">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-[11px] font-semibold text-slate-500">0{i + 1}</span>
                  <div>
                    <p className="text-[0.9375rem] font-semibold text-white">{m.title}</p>
                    <p className="mt-1 text-[0.8125rem] leading-relaxed text-slate-300">{m.body}</p>
                    <p className="mt-1.5 flex items-start gap-1.5 text-[11px] leading-relaxed text-slate-400">
                      <CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0 text-sun" aria-hidden="true" />
                      {m.inProduct}
                    </p>
                  </div>
                </div>
              </Reveal>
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
          {PROMISES.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08}>
              <div className="border-t border-slate-300 pt-4">
                <CheckCircle2 className="h-4 w-4 text-mastery" aria-hidden="true" />
                <p className="mt-2 text-[0.9375rem] font-semibold text-ink">{c.title}</p>
                <p className="mt-1 text-[0.8125rem] leading-relaxed text-slate-600">{c.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}