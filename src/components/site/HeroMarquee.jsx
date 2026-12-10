const ITEMS = [
  "T Level Management and Administration · City & Guilds 8715",
  "T Level Accounting · coming soon",
  "T Level Finance · coming soon",
  "18 guided lessons per course",
  "Specification references on every topic",
  "Exam-style marking with a real mark",
  "Spaced repetition that adapts",
  "Per-paper exam countdowns",
  "A Levels opening subject by subject",
];

/** A slow, continuous strip of what is actually inside the platform. */
export default function HeroMarquee() {
  return (
    <div className="overflow-hidden border-y border-border bg-ink py-3" aria-hidden="true">
      <div className="flex w-max animate-marquee gap-8 whitespace-nowrap">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center gap-8">
            {ITEMS.map((item) => (
              <span key={item} className="flex items-center gap-8 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-slate-300">
                {item}
                <span className="h-1 w-1 rounded-full bg-primary" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}