import { ShieldCheck } from "lucide-react";
import Reveal from "@/components/site/Reveal";

const LEARN = [
  {
    title: "Guided lessons",
    body: "Understand, example, practise, check. Teaching first, then a task, then a short check you cannot skip past.",
  },
  {
    title: "Active recall flashcards",
    body: "Reveal only after your attempt. Rate how it felt and the schedule takes over.",
  },
  {
    title: "Spaced repetition",
    body: "Hard cards return in a day or two, known cards move weeks out — at the point of forgetting, not after it.",
  },
  {
    title: "Interleaved practice",
    body: "Ten multiple-choice questions across topics, so you practise choosing the method as well as using it.",
  },
  {
    title: "Marked exam-style answers",
    body: "Written answers marked against mark points, with the marks you earned, the points you missed and one thing to fix.",
  },
  {
    title: "Study assistant",
    body: "Scoped to your subject, specification and topic. It says when it is unsure instead of inventing a requirement.",
  },
];

const PLAN = [
  {
    title: "Per-paper exam countdowns",
    body: "Each paper in each series has its own entry — confirmed, provisional or not yet published. Never estimated.",
  },
  {
    title: "A week planner you control",
    body: "Suggestions appear in the week grid; you decide what goes in. Nothing is scheduled on your behalf.",
  },
  {
    title: "Progress that is honest",
    body: "Coverage, accuracy and cards reviewed. Never a predicted grade, because that would be a guess.",
  },
  {
    title: "Real study time",
    body: "Minutes are measured from the session you actually did, not from an estimate of how long it should have taken.",
  },
];

const PROMISES = ["Private by default", "Leaderboards off by default", "No school email needed", "Nothing sold to anyone"];

export default function HomeFeatures() {
  return (
    <section className="border-t border-border bg-card">
      <div className="stage py-16 lg:py-24">
        <h2 className="max-w-3xl font-display text-[clamp(1.9rem,4vw,3.1rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-ink">
          Everything that makes you produce an answer
        </h2>

        <div className="mt-12 grid gap-14 md:grid-cols-[1.5fr_1fr] md:gap-12 lg:mt-16 lg:gap-20">
          <div>
            <h3 className="border-b-2 border-ink pb-3 text-[1.25rem] font-semibold text-ink">Learn</h3>
            <dl>
              {LEARN.map((item) => (
                <Reveal key={item.title} className="grid gap-1 border-b border-border py-5 lg:grid-cols-[0.8fr_1.2fr] lg:gap-8">
                  <dt className="text-[1.0625rem] font-semibold leading-snug tracking-[-0.015em] text-ink">{item.title}</dt>
                  <dd className="text-[0.875rem] leading-relaxed text-slate-600">{item.body}</dd>
                </Reveal>
              ))}
            </dl>
          </div>

          <div className="self-start bg-surface p-6 md:sticky md:top-32 lg:p-8">
            <h3 className="text-[1.25rem] font-semibold text-ink">Plan</h3>
            <dl className="mt-5 space-y-5">
              {PLAN.map((item) => (
                <div key={item.title}>
                  <dt className="text-[0.9375rem] font-semibold text-ink">{item.title}</dt>
                  <dd className="mt-1 text-[0.8125rem] leading-relaxed text-slate-600">{item.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <ul className="mt-10 flex flex-wrap gap-x-7 gap-y-2">
          {PROMISES.map((item) => (
            <li key={item} className="flex items-center gap-1.5 text-[0.8125rem] font-medium text-slate-600">
              <ShieldCheck className="h-3.5 w-3.5 text-mastery" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}