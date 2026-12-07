import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";

const METHODS = [
  {
    title: "Active recall",
    body: "You produce the answer before you see one. Retrieval strengthens memory far more than rereading a page that already feels familiar.",
    tag: "Every card, every question",
  },
  {
    title: "Spaced repetition",
    body: "Each rating sets the next review date. Weak material returns in a day or two, strong material moves weeks out, so you revise at the point of forgetting rather than after it.",
    tag: "1 → 3 → 7 → 16 → 35 days",
  },
  {
    title: "Interleaving",
    body: "Practice mixes topics and question types instead of drilling one block. It feels harder, and that is the point: an exam paper never tells you which topic a question belongs to.",
    tag: "Mixed practice by default",
  },
  {
    title: "Practice testing",
    body: "Low-stakes questions with a real mark and the points you missed, so the exam is never the first time you are tested.",
    tag: "Marked against mark points",
  },
  {
    title: "Feedback and reflection",
    body: "Every answer explains why, and what to review next. Knowing why you lost a mark is what stops you losing it again.",
    tag: "Explanation on every question",
  },
];

/** Forgetting curve with review points — drawn as the section scrolls in. */
function RetentionCurve() {
  return (
    <div className="rounded-lg border border-border bg-card p-5">
      <div className="flex items-baseline justify-between">
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">Retention over time</p>
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">With spaced review</p>
      </div>
      <svg viewBox="0 0 320 150" className="mt-3 h-40 w-full" role="img" aria-label="A forgetting curve that resets upwards at each spaced review, staying higher each time.">
        <defs>
          <linearGradient id="curveFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.35" />
            <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[30, 70, 110].map((y) => (
          <line key={y} x1="8" y1={y} x2="312" y2={y} stroke="hsl(var(--border))" strokeDasharray="3 4" />
        ))}
        <motion.path
          d="M8 20 C 34 62, 44 84, 64 92 L 64 30 C 92 66, 100 76, 124 80 L 124 26 C 154 60, 162 68, 190 70 L 190 22 C 222 50, 232 56, 262 58 L 262 18 C 288 30, 300 34, 312 36"
          fill="none"
          stroke="hsl(var(--primary))"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.8, ease: "easeInOut" }}
        />
        <motion.path
          d="M8 20 C 34 62, 44 84, 64 92 L 64 30 C 92 66, 100 76, 124 80 L 124 26 C 154 60, 162 68, 190 70 L 190 22 C 222 50, 232 56, 262 58 L 262 18 C 288 30, 300 34, 312 36 L 312 150 L 8 150 Z"
          fill="url(#curveFill)"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.2, delay: 0.6 }}
        />
        {[64, 124, 190, 262].map((x, i) => (
          <motion.circle
            key={x}
            cx={x}
            cy={[30, 26, 22, 18][i]}
            r="3.5"
            fill="hsl(var(--foreground))"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ delay: 0.4 + i * 0.28, type: "spring", stiffness: 320, damping: 18 }}
          />
        ))}
      </svg>
      <p className="mt-2 text-[11px] leading-relaxed text-slate-500">
        Each review lands just as the material starts to fade, which keeps it retrievable for longer — and for less total
        time than rereading it repeatedly.
      </p>
    </div>
  );
}

export default function ScienceSection() {
  return (
    <section className="border-b border-border bg-card">
      <div className="stage grid gap-10 py-16 lg:grid-cols-[1fr_1fr] lg:gap-16 lg:py-20">
        <div>
          <p className="label-meta">Science-backed learning</p>
          <h2 className="mt-3 font-display text-[clamp(1.6rem,2.8vw,2.35rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-ink">
            Five techniques with real evidence, built into the product
          </h2>
          <p className="mt-4 max-w-lg text-[0.875rem] leading-relaxed text-slate-600">
            Highlighting and rereading feel productive and are among the weakest ways to revise. Every part of this platform
            is organised around the methods that consistently outperform them — not as a claim on a landing page, but as how
            the lessons, cards, practice and plan actually work.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="mt-7"
          >
            <RetentionCurve />
          </motion.div>
        </div>

        <ol className="border-t border-border">
          {METHODS.map((m, i) => (
            <motion.li
              key={m.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group grid gap-1 border-b border-border py-4 sm:grid-cols-[auto_1fr] sm:gap-5"
            >
              <span className="font-mono text-[11px] font-semibold text-slate-400">0{i + 1}</span>
              <div>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="text-[0.9375rem] font-semibold text-ink">{m.title}</h3>
                  <span className="rounded-full bg-secondary px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-600">
                    {m.tag}
                  </span>
                </div>
                <p className="mt-1 text-[0.8125rem] leading-relaxed text-slate-600">{m.body}</p>
              </div>
            </motion.li>
          ))}
          <li className="pt-5">
            <Link
              to="/how-it-works"
              className="inline-flex items-center gap-1.5 text-[0.8125rem] font-semibold text-ink hover:underline"
            >
              See how each method is used
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </li>
        </ol>
      </div>
    </section>
  );
}