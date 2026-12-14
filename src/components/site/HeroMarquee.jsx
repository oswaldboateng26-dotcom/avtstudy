import { cn } from "@/lib/utils";
import MarqueePause, { useMarqueePause } from "@/components/site/MarqueePause";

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

/**
 * A slow strip of what is actually inside the platform.
 *
 * The words are decorative — they repeat what the page already says — so the
 * moving content is hidden from assistive technology while the pause control
 * stays in the accessibility tree. A visitor who has asked for reduced motion
 * gets the first frame, still, and no control to press.
 */
export default function HeroMarquee() {
  const { paused, toggle, showControl } = useMarqueePause();

  return (
    <div className="relative overflow-hidden border-y border-border bg-ink py-3">
      <div
        aria-hidden="true"
        className={cn("flex w-max animate-marquee gap-8 whitespace-nowrap", paused && "[animation-play-state:paused]")}
      >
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
      {showControl && <MarqueePause paused={paused} onToggle={toggle} />}
    </div>
  );
}