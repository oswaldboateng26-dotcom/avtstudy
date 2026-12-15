import { motion } from "framer-motion";
import { Flame, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

const XP_PER_LEVEL = 250;

/** Level ring, streak flame and today's minutes — the "how am I doing" panel. */
export default function HeroStats({ xp = 0, streak = 0, minutesToday = 0, goal = 30, week = [] }) {
  const level = Math.floor(xp / XP_PER_LEVEL) + 1;
  const into = xp % XP_PER_LEVEL;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.08, type: "spring", stiffness: 220, damping: 18 }}
        className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2"
      >
        <div className="relative h-14 w-14">
          <svg viewBox="0 0 64 64" className="h-14 w-14 -rotate-90">
            <circle cx="32" cy="32" r="27" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="5" />
            <motion.circle
              cx="32"
              cy="32"
              r="27"
              fill="none"
              stroke="hsl(var(--primary))"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray={2 * Math.PI * 27}
              initial={{ strokeDashoffset: 2 * Math.PI * 27 }}
              animate={{ strokeDashoffset: 2 * Math.PI * 27 * (1 - (into / XP_PER_LEVEL)) }}
              transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            />
          </svg>
          <span className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-display text-[15px] font-bold leading-none text-white">{level}</span>
            <span className="text-[10px] uppercase tracking-wider text-slate-400">level</span>
          </span>
        </div>
        <div className="pr-1 text-left">
          <p className="flex items-center gap-1 font-display text-sm font-semibold text-white">
            <Zap className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            {xp} XP
          </p>
          <p className="text-[11px] text-slate-400">{XP_PER_LEVEL - into} to level {level + 1}</p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.16, type: "spring", stiffness: 220, damping: 18 }}
        className="relative rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-center"
      >
        {streak > 0 && (
          <span className="pointer-events-none absolute inset-0 animate-pulse-ring rounded-xl bg-amber-400/20" aria-hidden="true" />
        )}
        <p className="relative flex items-center justify-center gap-1 font-display text-xl font-semibold text-white">
          <Flame className={cn("h-4 w-4 text-amber-400", streak > 0 && "animate-float")} aria-hidden="true" />
          {streak}
        </p>
        <p className="relative text-[11px] uppercase tracking-wider text-slate-400">day streak</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.24, type: "spring", stiffness: 220, damping: 18 }}
        className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-center"
      >
        <p className="font-display text-xl font-semibold text-white">{minutesToday}</p>
        <p className="text-[11px] uppercase tracking-wider text-slate-400">of {goal} min</p>
        <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-white/15">
          <div
            className="h-full rounded-full bg-primary transition-all duration-700"
            style={{ width: `${Math.min(100, Math.round((minutesToday / Math.max(1, goal)) * 100))}%` }}
          />
        </div>
      </motion.div>

      {week.length > 0 && (
        <div className="mt-2 w-full">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
            This week · minutes studied
          </p>
          <div className="mt-1 flex items-start gap-1.5">
            {week.map((d, i) => (
              <div key={d.date} className="flex flex-1 flex-col items-center gap-1">
                <motion.span
                  initial={{ scaleY: 0, opacity: 0 }}
                  animate={{ scaleY: 1, opacity: 1 }}
                  transition={{ delay: 0.3 + i * 0.06, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  title={`${d.label}: ${d.minutes} min`}
                  className={cn("h-2 w-full origin-bottom rounded-full", d.minutes > 0 ? "bg-primary" : "bg-white/15")}
                />
                <span className="text-[10px] uppercase text-slate-400">{(d.label || "").slice(0, 2)}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}