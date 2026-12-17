import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const STEPS = [
  {
    tag: "01 · Set up",
    title: "Pick the specification, not just the subject",
    body: "Board, code and version. AQA 7357 and OCR H240 are different courses, so they get different topics, different papers and different dates.",
    panel: (
      <div className="space-y-2">
        {[
          { label: "Qualification", value: "T Level" },
          { label: "Subject", value: "Management and Administration" },
          { label: "Awarding organisation", value: "City & Guilds" },
          { label: "Specification", value: "8715 · Specification v1.5" },
        ].map((row, i) => (
          <div
            key={row.label}
            className="flex items-center justify-between gap-4 rounded-md border border-border bg-card px-3 py-2.5"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">{row.label}</span>
            <span className="text-[0.8125rem] font-semibold text-ink">{row.value}</span>
          </div>
        ))}
      </div>
    ),
  },
  {
    tag: "02 · Open your course",
    title: "Your topics arrive in the specification's own order",
    body: "Core content, the employer-set project and your occupational specialism stay separate — with each topic mapped to the official specification and carrying the section reference it maps to.",
    panel: (
      <div className="space-y-2">
        {[
          { ref: "Core A1", title: "Business contexts and structures", status: "Published" },
          { ref: "Core A2", title: "Project management fundamentals", status: "Published" },
          { ref: "Core B1", title: "Financial planning and control", status: "Published" },
          { ref: "ESP", title: "Employer-set project", status: "In progress" },
        ].map((t) => (
          <div key={t.ref} className="flex items-center gap-3 rounded-md border border-border bg-card px-3 py-2.5">
            <span className="font-mono text-[10.5px] font-semibold text-slate-500">{t.ref}</span>
            <span className="min-w-0 flex-1 truncate text-[0.8125rem] font-medium text-ink">{t.title}</span>
            <span className="shrink-0 text-[10px] font-semibold uppercase tracking-wider text-slate-500">{t.status}</span>
          </div>
        ))}
      </div>
    ),
  },
  {
    tag: "03 · Learn actively",
    title: "Retrieve first. The answer comes after your attempt",
    body: "Every lesson is understand, example, practise, check. Cards ask before they reveal, and written answers are marked against the points a strong answer needs.",
    panel: (
      <div className="rounded-md border border-border bg-card p-4">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Question · 4 marks</p>
        <p className="mt-2 text-[0.875rem] font-medium leading-snug text-ink">
          Explain two ways a business could improve its gross profit margin.
        </p>
        <div className="mt-3 space-y-1.5">
          <div className="h-2 w-full rounded-full bg-secondary" />
          <div className="h-2 w-11/12 rounded-full bg-secondary" />
          <div className="h-2 w-8/12 rounded-full bg-secondary" />
        </div>
        <div className="mt-3 flex items-center gap-2 border-t border-border pt-3">
          <CheckCircle2 className="h-3.5 w-3.5 text-mastery" aria-hidden="true" />
          <p className="text-[11px] font-semibold text-ink">3 of 4 marks · one point missing</p>
        </div>
      </div>
    ),
  },
  {
    tag: "04 · Keep it retrievable",
    title: "The schedule decides what comes back, and when",
    body: "Cards you struggled with return in a day or two. Cards you knew move further out. Topics you have not touched rise back up the plan before the exam, not after it.",
    panel: (
      <div className="rounded-md border border-border bg-card p-4">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Next reviews</p>
        <div className="mt-3 space-y-2">
          {[
            { when: "Tomorrow", what: "4 cards · margin calculations", tone: "bg-red-500/70" },
            { when: "In 3 days", what: "6 cards · cash flow forecasting", tone: "bg-deadline" },
            { when: "In 9 days", what: "5 cards · stakeholder analysis", tone: "bg-mastery" },
          ].map((r) => (
            <div key={r.when} className="flex items-center gap-3">
              <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${r.tone}`} aria-hidden="true" />
              <span className="w-20 shrink-0 text-[11px] font-semibold text-ink">{r.when}</span>
              <span className="min-w-0 flex-1 truncate text-[11px] text-slate-600">{r.what}</span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
];

export default function ScrollStory() {
  const ref = useRef(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const railScale = useTransform(scrollYProgress, [0, 1], [0.05, 1]);

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const next = Math.min(STEPS.length - 1, Math.max(0, Math.floor(value * STEPS.length)));
    setActive(next);
  });

  return (
    <section
      ref={ref}
      className="relative overflow-hidden border-b border-border bg-card lg:h-[280vh] lg:overflow-visible"
    >
      {/*
       * The pinning and the fixed height exist only from lg up. Below it the
       * section is ordinary flow, so nothing is clipped and every step can be
       * read without scrolling the page to drive a reveal.
       */}
      <div className="lg:sticky lg:top-[5.5rem] lg:flex lg:h-[calc(100vh-5.5rem)] lg:items-center lg:overflow-hidden">
        <div
          className="pointer-events-none absolute -right-24 top-1/3 h-72 w-72 animate-drift rounded-full bg-primary/20 blur-3xl"
          aria-hidden="true"
        />
        <div className="stage relative grid w-full gap-10 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:py-0">
          <div>
            <p className="label-meta">The process, as you scroll</p>
            <h2 className="mt-3 font-display text-[clamp(1.6rem,2.8vw,2.35rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-ink">
              From signing up to a plan that runs itself
            </h2>

            <div className="relative mt-8 pl-6">
              <div className="absolute left-0 top-1 h-full w-px bg-border" aria-hidden="true" />
              <motion.div
                style={{ scaleY: railScale }}
                className="absolute left-0 top-1 h-full w-px origin-top bg-primary"
                aria-hidden="true"
              />
              <ul className="space-y-5">
                {STEPS.map((step, i) => (
                  <li key={step.tag} className="relative">
                    <span
                      className={`absolute -left-6 top-2 h-2 w-2 rounded-full transition-colors duration-300 ${
                        i <= active ? "bg-primary" : "bg-border"
                      }`}
                      aria-hidden="true"
                    />
                    <div className={`transition-opacity duration-300 ${i === active ? "" : "lg:opacity-[0.42]"}`}>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">{step.tag}</p>
                      <h3 className="mt-1 text-[0.9375rem] font-semibold leading-snug text-ink">{step.title}</h3>

                      {/* Below lg every step reads in full: nothing is pinned, clipped or dimmed. */}
                      <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-slate-600 lg:hidden">{step.body}</p>

                      {/* From lg up the active step keeps its scroll-driven reveal. */}
                      <AnimatePresence initial={false}>
                        {i === active && (
                          <motion.p
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className="hidden overflow-hidden text-[0.8125rem] leading-relaxed text-slate-600 lg:block"
                          >
                            <span className="mt-1.5 block">{step.body}</span>
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="hidden lg:block">
            <div className="rounded-lg border border-border bg-background p-4 shadow-[0_30px_60px_-45px_rgba(33,31,24,0.5)]">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">In the product</span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                  {active + 1} / {STEPS.length}
                </span>
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  {STEPS[active].panel}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}