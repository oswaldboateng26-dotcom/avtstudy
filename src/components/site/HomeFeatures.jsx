import { motion } from "framer-motion";
import {
  BookOpenCheck,
  Brain,
  CalendarClock,
  CalendarRange,
  ClipboardCheck,
  Layers,
  LineChart,
  MessageSquare,
  Repeat,
  ShieldCheck,
  Timer,
} from "lucide-react";

const GROUPS = [
  {
    label: "Learn",
    items: [
      {
        icon: BookOpenCheck,
        title: "Guided lessons",
        body: "Understand, example, practise, check. Teaching first, then a task, then a short check you cannot skip past.",
      },
      {
        icon: Brain,
        title: "Active recall flashcards",
        body: "Reveal only after your attempt. Rate how it felt and the schedule takes over.",
      },
      {
        icon: Repeat,
        title: "Spaced repetition",
        body: "Hard cards return in a day or two, known cards move weeks out — at the point of forgetting, not after it.",
      },
      {
        icon: Layers,
        title: "Interleaved practice",
        body: "Ten multiple-choice questions across topics, so you practise choosing the method as well as using it.",
      },
      {
        icon: ClipboardCheck,
        title: "Marked exam-style answers",
        body: "Written answers marked against mark points, with the marks you earned, the points you missed and one thing to fix.",
      },
      {
        icon: MessageSquare,
        title: "Study assistant",
        body: "Scoped to your subject, specification and topic. It says when it is unsure instead of inventing a requirement.",
      },
    ],
  },
  {
    label: "Plan",
    items: [
      {
        icon: CalendarClock,
        title: "Per-paper exam countdowns",
        body: "Each paper in each series has its own entry — confirmed, provisional or not yet published. Never estimated.",
      },
      {
        icon: CalendarRange,
        title: "A week planner you control",
        body: "Suggestions appear in the week grid; you decide what goes in. Nothing is scheduled on your behalf.",
      },
      {
        icon: LineChart,
        title: "Progress that is honest",
        body: "Coverage, accuracy and cards reviewed. Never a predicted grade, because that would be a guess.",
      },
      {
        icon: Timer,
        title: "Real study time",
        body: "Minutes are measured from the session you actually did, not from an estimate of how long it should have taken.",
      },
    ],
  },
];

export default function HomeFeatures() {
  return (
    <section className="stage py-16 lg:py-20">
      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <p className="label-meta">What is inside</p>
          <h2 className="mt-3 font-display text-[clamp(1.65rem,2.6vw,2.15rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-ink">
            Everything that makes you produce an answer
          </h2>
        </div>
        <p className="max-w-xl self-end text-[0.875rem] leading-relaxed text-slate-600">
          Ten tools, one loop: learn it, retrieve it, get marked, come back to it at the right time. Nothing decorative, and
          nothing that only exists on this page.
        </p>
      </div>

      <div className="mt-10 space-y-10">
        {GROUPS.map((group, gIndex) => (
          <div key={group.label}>
            <div className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 bg-primary" aria-hidden="true" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">{group.label}</p>
            </div>
            <div className="mt-4 grid gap-x-10 md:grid-cols-2">
              {group.items.map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.45, delay: i * 0.05 }}
                    className="group flex gap-3.5 border-t border-border py-5"
                  >
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-secondary transition-colors group-hover:bg-primary">
                      <Icon className="h-3.5 w-3.5 text-ink" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-[0.9375rem] font-semibold text-ink">{item.title}</h3>
                      <p className="mt-1 text-[0.8125rem] leading-relaxed text-slate-600">{item.body}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border pt-5">
        {["Private by default", "Leaderboards off by default", "No school email needed", "Nothing sold to anyone"].map((item) => (
          <span key={item} className="flex items-center gap-1.5 text-[11.5px] font-medium text-slate-600">
            <ShieldCheck className="h-3.5 w-3.5 text-mastery" aria-hidden="true" />
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}