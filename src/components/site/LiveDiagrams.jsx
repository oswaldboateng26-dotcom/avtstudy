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

/* ---------- the diagrams, each one always moving ---------- */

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

function ClockSweep() {
  return (
    <div className="relative flex h-40 items-center justify-center" aria-hidden="true">
      <span className="absolute h-28 w-28 rounded-full border-2 border-border" />
      <span className="absolute h-28 w-28 animate-spin-slow">
        <span className="absolute left-1/2 top-1/2 h-1 w-11 origin-left -translate-y-1/2 rounded-full bg-primary" />
      </span>
      <span className="absolute h-28 w-28 animate-spin-slow [animation-duration:6s]">
        <span className="absolute left-1/2 top-1/2 h-0.5 w-7 origin-left -translate-y-1/2 rounded-full bg-ink" />
      </span>
      <span className="h-3 w-3 rounded-full bg-ink" />
    </div>
  );
}

function TickingList() {
  return (
    <div className="flex h-40 flex-col justify-center gap-2.5 px-2" aria-hidden="true">
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="flex items-center gap-2">
          <span
            className="flex h-4 w-4 animate-twinkle items-center justify-center rounded-[4px] bg-mastery text-[9px] font-bold text-white"
            style={{ animationDelay: `${i * 0.45}s` }}
          >
            ✓
          </span>
          <span className="h-2 rounded-full bg-slate-100" style={{ width: `${86 - i * 12}%` }} />
        </div>
      ))}
    </div>
  );
}

function TileGrid() {
  return (
    <div className="grid h-40 grid-cols-4 content-center gap-2 px-2" aria-hidden="true">
      {Array.from({ length: 8 }).map((_, i) => (
        <span
          key={i}
          className="h-8 animate-twinkle rounded-md bg-primary/70"
          style={{ animationDelay: `${(i % 4) * 0.3 + Math.floor(i / 4) * 0.15}s` }}
        />
      ))}
    </div>
  );
}

function FocusRings() {
  return (
    <div className="relative flex h-40 items-center justify-center" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="absolute animate-pulse-ring rounded-full border border-mastery/60"
          style={{ height: `${44 + i * 28}px`, width: `${44 + i * 28}px`, animationDelay: `${i * 0.5}s` }}
        />
      ))}
      <span className="h-2.5 w-2.5 rounded-full bg-mastery" />
    </div>
  );
}

function RisingBars() {
  return (
    <div className="flex h-40 items-end justify-center gap-2" aria-hidden="true">
      {[28, 44, 58, 74, 92].map((h, i) => (
        <span
          key={i}
          className="w-6 animate-bob rounded-t-md bg-mastery/80"
          style={{ height: `${h}%`, animationDelay: `${i * 0.22}s` }}
        />
      ))}
    </div>
  );
}

/* ---------- one different set per page ---------- */

const SETS = {
  home: [
    { title: "Every recall rebuilds it", caption: "Each time you pull a fact out of memory the trace gets stronger. That is why testing beats rereading.", art: PulseRings },
    { title: "The habit, day by day", caption: "Short sessions every day hold the streak together. A missed day resets the chain, so ten minutes today counts.", art: StreakBars },
    { title: "Subjects take turns", caption: "Interleaving forces your brain to choose the right method, which is what exam questions demand.", art: Orbit },
  ],
  method: [
    { title: "Reviews space out", caption: "Learn it, test it, then leave it. Each successful recall earns a longer gap before the next one.", art: RisingBars },
    { title: "One loop, four steps", caption: "Understand, see it worked, do it yourself, then check. The lesson path follows that loop for every topic.", art: FocusRings },
    { title: "Marked like the exam", caption: "Written answers are marked against the points the question actually rewards, so you see exactly what was missing.", art: TickingList },
  ],
  catalogue: [
    { title: "Specification, not guesswork", caption: "Every topic is pinned to a section of the official specification, so nothing you revise is off-syllabus.", art: TileGrid },
    { title: "One board at a time", caption: "AQA, Pearson Edexcel, OCR and the rest examine different content. Pick your board and the topics match it.", art: FocusRings },
    { title: "Open, or honestly closed", caption: "Available courses are complete. Everything else is labelled coming soon rather than quietly missing.", art: TickingList },
  ],
  schools: [
    { title: "A whole class in a minute", caption: "Students pick their own specification and start. No imports, no spreadsheet, no setup for the teacher.", art: Orbit },
    { title: "See who needs help", caption: "Topic confidence shows where a class is stuck, so you can reteach the thing that actually failed.", art: RisingBars },
    { title: "Homework that marks itself", caption: "Set practice as homework and every answer is marked with feedback before the next lesson.", art: TickingList },
  ],
  student: [
    { title: "Your week at a glance", caption: "Each bar is a day. Fill the week and the streak keeps growing.", art: StreakBars },
    { title: "Time left, not time spent", caption: "The countdown runs to your next paper, so the plan is built around what is actually left.", art: ClockSweep },
    { title: "Confidence per topic", caption: "Topics move from learning to confident as you answer correctly, so you know what to revisit.", art: FocusRings },
  ],
};

export default function LiveDiagramStrip({ variant = "home", className }) {
  const cards = SETS[variant] || SETS.home;
  return (
    <div className={cn("grid gap-4 md:grid-cols-3", className)}>
      {cards.map(({ title, caption, art: Art }) => (
        <Card key={title} title={title} caption={caption}>
          <Art />
        </Card>
      ))}
    </div>
  );
}