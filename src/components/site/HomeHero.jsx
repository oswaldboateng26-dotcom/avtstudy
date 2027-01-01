import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import DashboardPreview from "@/components/site/DashboardPreview";

/**
 * The homepage hero.
 *
 * The first thing a visitor sees, so it carries the sequence: the label, the
 * headline, the drawing underline, the sentence and the two actions arrive in
 * order rather than all at once. The preview then settles in behind them.
 *
 * The scroll motion is deliberately small — the preview lifts by a few tens of
 * pixels and shrinks by three per cent as the hero leaves, and the scroll cue
 * fades out. Nothing moves far enough to read as a gimmick, and MotionConfig in
 * the root document drops the transform entirely for anyone who asks for
 * reduced motion, leaving the opacity fade.
 */
const FACTS = [
  { value: "Specification-level", label: "Board, code and version, not a generic course" },
  { value: "Per paper", label: "Exam countdowns from published timetables" },
  { value: "Mixed routes", label: "A Levels, T Levels and V Levels in one account" },
];

const EASE = [0.16, 1, 0.3, 1];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.04 } },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE } },
};

export default function HomeHero({ isAuthenticated }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const previewY = useTransform(scrollYProgress, [0, 1], [0, 46]);
  const previewScale = useTransform(scrollYProgress, [0, 1], [1, 0.97]);
  const cueOpacity = useTransform(scrollYProgress, [0, 0.16], [1, 0]);

  return (
    <section ref={ref} className="relative overflow-hidden border-b border-border bg-background">
      <div className="stage relative grid gap-8 py-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14 lg:py-14">
        {/* min-w-0: a grid item defaults to its min-content width, which let the
            preview push the whole column wider than a phone screen. */}
        <motion.div variants={container} initial="hidden" animate="show" className="min-w-0">
          <motion.p
            variants={item}
            className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500"
          >
            <span className="h-[3px] w-6 shrink-0 rounded-full bg-primary" aria-hidden="true" />
            Controlled beta · T Level Management and Administration open now
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-4 font-display text-[clamp(2.25rem,5.4vw,4.1rem)] font-semibold leading-[1] tracking-[-0.045em] text-ink sm:mt-5"
          >
            Revision built around
            <br />
            <span className="relative inline-block">
              <span className="relative z-10">the course you&rsquo;re actually studying.</span>
              {/* Draws in from the left once the headline has landed. */}
              <motion.span
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.7, delay: 0.55, ease: EASE }}
                className="absolute -bottom-[0.14em] left-0 z-0 h-[0.09em] w-[2.4em] origin-left bg-primary"
              />
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-[0.9375rem] leading-relaxed text-slate-600 sm:text-base"
          >
            Learn your specification, practise what you remember and understand what to improve next. T Level Management
            and Administration is open now, with the topics, cards, questions and exam dates that belong to it.
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-col gap-2.5 sm:flex-row">
            <Button asChild className="h-11 rounded-md px-6 text-[0.9375rem] font-semibold">
              <Link to={isAuthenticated ? "/dashboard" : "/qualifications/t-level"}>
                Explore Management &amp; Administration
                <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-11 rounded-md border-border bg-card px-6 text-[0.9375rem] font-semibold text-ink hover:bg-secondary"
            >
              <Link to="/how-it-works">How it works</Link>
            </Button>
          </motion.div>

          <motion.dl variants={item} className="mt-8 grid gap-4 border-t border-border pt-5 sm:grid-cols-3 lg:mt-10">
            {FACTS.map((fact) => (
              <div key={fact.value} className="pr-4">
                <dt className="text-[0.8125rem] font-semibold text-ink">{fact.value}</dt>
                <dd className="mt-0.5 text-[11.5px] leading-snug text-slate-500">{fact.label}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        <motion.div
          style={{ y: previewY, scale: previewScale }}
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: EASE }}
          className="relative min-w-0"
        >
          <DashboardPreview />
        </motion.div>
      </div>

      {/* A quiet cue that there is more below; it fades as soon as you scroll. */}
      <motion.div
        style={{ opacity: cueOpacity }}
        className="pointer-events-none absolute bottom-3 left-1/2 hidden -translate-x-1/2 lg:block"
        aria-hidden="true"
      >
        <span className="flex flex-col items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
          Scroll
          <ChevronDown className="h-4 w-4 animate-bob" />
        </span>
      </motion.div>
    </section>
  );
}