import { useId } from "react";
import { motion } from "framer-motion";

const drawIn = (delay = 0) => ({
  initial: { pathLength: 0, opacity: 0 },
  whileInView: { pathLength: 1, opacity: 1 },
  viewport: { once: true, amount: 0.35 },
  transition: { duration: 1.3, delay, ease: "easeInOut" },
});

/**
 * The forgetting curve, reviewed. One line shows memory decaying on its own;
 * the sawtooth shows what happens when each review catches it before it drops.
 */
export function ForgettingCurve({ className = "" }) {
  const id = useId();
  return (
    <svg viewBox="0 0 320 176" className={className} role="img" aria-label="Memory retention decaying over time, and lifted again at each review">
      <defs>
        <linearGradient id={`${id}-fill`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.35" />
          <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
        </linearGradient>
      </defs>

      {[40, 80, 120].map((y) => (
        <line key={y} x1="10" y1={y} x2="308" y2={y} stroke="hsl(var(--border))" strokeWidth="1" strokeDasharray="2 5" />
      ))}
      <line x1="10" y1="150" x2="308" y2="150" stroke="hsl(var(--border))" strokeWidth="1" />

      <motion.path
        d="M10 22 C 70 26 170 130 300 148"
        fill="none"
        stroke="hsl(var(--muted-foreground))"
        strokeWidth="1.6"
        strokeDasharray="4 4"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.15 }}
      />
      <motion.path
        d="M10 22 C 34 30 52 96 78 104 L 84 34 C 112 106 132 106 150 104 L 156 32 C 178 106 198 106 222 104 L 228 30 C 252 30 268 92 300 100"
        fill="none"
        stroke="hsl(var(--primary))"
        strokeWidth="2.6"
        strokeLinecap="round"
        {...drawIn(0.35)}
      />
      <motion.path
        d="M10 22 C 34 30 52 96 78 104 L 84 34 C 108 42 124 96 150 104 L 156 32 C 180 40 196 94 222 104 L 228 30 C 252 38 268 92 300 100 L 300 150 L 10 150 Z"
        fill={`url(#${id}-fill)`}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.9 }}
      />

      {[
        { x: 84, label: "1 day" },
        { x: 156, label: "3 days" },
        { x: 228, label: "7 days" },
        { x: 300, label: "30 days" },
      ].map((point, i) => (
        <motion.g
          key={point.label}
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7 + i * 0.18, type: "spring", stiffness: 260, damping: 16 }}
          style={{ transformOrigin: `${point.x}px 32px` }}
        >
          <circle cx={point.x} cy="32" cy-cy="34" r="4" fill="hsl(var(--foreground))" />
          <text x={point.x} y="168" textAnchor="middle" fontSize="8" fill="hsl(var(--muted-foreground))">
            {point.label}
          </text>
        </motion.g>
      ))}
    </svg>
  );
}

/**
 * Retrieval practice as a loop rather than a straight line: each pass through
 * it is what moves the item towards durable memory.
 */
export function RetrievalLoop({ className = "" }) {
  const steps = [
    { label: "Learn", x: 160, y: 26 },
    { label: "Recall", x: 268, y: 98 },
    { label: "Practise", x: 160, y: 168 },
    { label: "Review", x: 52, y: 98 },
  ];
  return (
    <svg viewBox="0 0 320 196" className={className} role="img" aria-label="A cycle of learning, recall, practice and review">
      <motion.circle
        cx="160"
        cy="98"
        r="70"
        fill="none"
        stroke="hsl(var(--border))"
        strokeWidth="1.5"
        strokeDasharray="3 6"
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: "160px 98px" }}
      />
      <motion.g
        animate={{ rotate: 360 }}
        transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: "160px 98px" }}
      >
        <circle cx="160" cy="28" r="5" fill="hsl(var(--primary))" />
      </motion.g>
      {steps.map((step, i) => (
        <motion.g
          key={step.label}
          initial={{ opacity: 0, scale: 0.6 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 + i * 0.12, type: "spring", stiffness: 240, damping: 15 }}
          style={{ transformOrigin: `${step.x}px ${step.y}px` }}
        >
          <circle cx={step.x} cy={step.y} r="24" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="2" />
          <text
            x={step.x}
            y={step.y + 4}
            textAnchor="middle"
            fontSize="9"
            fontWeight="600"
            fill="hsl(var(--foreground))"
          >
            {step.label}
          </text>
        </motion.g>
      ))}
    </svg>
  );
}

/**
 * Spaced review: each gap is longer than the last, which is what moves a topic
 * into long-term memory instead of the night before.
 */
export function SpacedSchedule({ className = "" }) {
  const steps = [
    { label: "Day 1", h: 30 },
    { label: "Day 3", h: 52 },
    { label: "Day 7", h: 74 },
    { label: "Day 14", h: 96 },
    { label: "Day 30", h: 118 },
  ];
  return (
    <svg viewBox="0 0 320 160" className={className} role="img" aria-label="Reviews spaced one, three, seven, fourteen and thirty days apart">
      <line x1="10" y1="132" x2="310" y2="132" stroke="hsl(var(--border))" strokeWidth="1" />
      {steps.map((step, i) => {
        const x = 24 + i * 58;
        return (
          <g key={step.label}>
            <motion.rect
              x={x}
              y={132 - step.h}
              width="34"
              height={step.h}
              rx="6"
              fill="hsl(var(--primary))"
              initial={{ height: 0, y: 132 }}
              whileInView={{ height: step.h, y: 132 - step.h }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            />
            <text x={x + 17} y="148" textAnchor="middle" fontSize="9" fill="hsl(var(--muted-foreground))">
              {step.label}
            </text>
          </g>
        );
      })}
      <motion.circle
        r="4"
        fill="hsl(var(--foreground))"
        initial={{ cx: 24, cy: 122, opacity: 0 }}
        whileInView={{ cx: [41, 99, 157, 215, 273], cy: [96, 76, 54, 32, 12], opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2.4, delay: 0.6, ease: "easeInOut" }}
      />
    </svg>
  );
}

function DiagramCard({ title, caption, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-2xl border border-border bg-card p-5 transition-shadow hover:shadow-[0_24px_60px_-40px_rgba(11,31,77,0.5)]"
    >
      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">{title}</p>
      <div className="mt-3">{children}</div>
      <p className="mt-3 text-[0.8125rem] leading-relaxed text-slate-600">{caption}</p>
    </motion.div>
  );
}

/** The three diagrams together, for the marketing pages. */
export default function DiagramStrip() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <DiagramCard
        title="Memory fades"
        caption="Left alone, what you learn drops away within days. Each review catches it before it goes."
      >
        <ForgettingCurve className="h-40 w-full" />
      </DiagramCard>
      <DiagramCard
        title="Reviews space out"
        caption="Every successful recall buys a longer gap: one day, then three, then a week, then a month."
      >
        <SpacedSchedule className="h-40 w-full" />
      </DiagramCard>
      <DiagramCard
        title="The study loop"
        caption="You learn a topic, retrieve it, practise it under exam conditions, then review what you got wrong."
      >
        <RetrievalLoop className="h-40 w-full" />
      </DiagramCard>
    </div>
  );
}