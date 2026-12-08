import { cn } from "@/lib/utils";

function Card({ title, caption, children }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 transition-shadow hover:shadow-[0_24px_60px_-40px_rgba(33,31,24,0.5)]">
      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">{title}</p>
      <div className="mt-3">{children}</div>
      <p className="mt-3 text-[0.8125rem] leading-relaxed text-slate-600">{caption}</p>
    </div>
  );
}

/** Rings that keep expanding: every recall rebuilds the memory. */
function PulseRings() {
  return (
    <div className="relative flex h-40 items-center justify-center" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="absolute h-16 w-16 animate-pulse-ring rounded-full border-2 border-primary/70"
          style={{ animationDelay: `${i * 0.66}s` }}
        />
      ))}
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-primary font-display text-[12px] font-bold uppercase tracking-wide text-ink">
        recall
      </span>
    </div>
  );
}

/** Seven bars breathing, one per day: the habit that builds the streak. */
function StreakBars() {
  const heights = [38, 62, 30, 78, 52, 88, 66];
  return (
    <div className="flex h-40 items-end justify-center gap-2" aria-hidden="true">
      {heights.map((h, i) => (
        <span
          key={i}
          className="w-4 animate-bob rounded-t-md bg-gradient-to-t from-primary/35 to-primary"
          style={{ height: `${h}%`, animationDelay: `${i * 0.18}s` }}
        />
      ))}
    </div>
  );
}

/** Two subjects orbiting one topic: interleaving keeps both fresh. */
function Orbit() {
  return (
    <div className="relative flex h-40 items-center justify-center" aria-hidden="true">
      <span className="absolute h-28 w-28 rounded-full border border-dashed border-border" />
      <span className="absolute h-28 w-28 animate-spin-slow">
        <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-primary" />
        <span className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-mastery" />
      </span>
      <span className="relative flex h-16 w-16 animate-float items-center justify-center rounded-full bg-ink text-[10px] font-semibold uppercase tracking-wider text-white">
        topic
      </span>
    </div>
  );
}

/**
 * Three diagrams that are always moving — no scrolling or clicking needed.
 * Placed high on the marketing pages so the product feels alive on arrival.
 */
export default function LiveDiagramStrip({ className }) {
  return (
    <div className={cn("grid gap-4 md:grid-cols-3", className)}>
      <Card title="Every recall rebuilds it" caption="Each time you pull a fact out of memory, the trace gets stronger. That is why testing beats rereading.">
        <PulseRings />
      </Card>
      <Card title="The habit, day by day" caption="Short sessions every day hold the streak together. A missed day resets the chain, so ten minutes today counts.">
        <StreakBars />
      </Card>
      <Card title="Subjects take turns" caption="Interleaving your subjects forces your brain to choose the right method, which is what exam questions demand.">
        <Orbit />
      </Card>
    </div>
  );
}