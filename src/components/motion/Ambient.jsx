import { cn } from "@/lib/utils";

/**
 * Always-moving background: soft light orbs drifting behind the page plus a few
 * twinkling dots. Pure CSS animation, so it runs on every page without any
 * scroll trigger or JavaScript.
 */
export function AmbientBackdrop({ className }) {
  return (
    <div className={cn("pointer-events-none fixed inset-0 -z-10 overflow-hidden", className)} aria-hidden="true">
      <div className="absolute -left-28 top-8 h-72 w-72 animate-drift rounded-full bg-[radial-gradient(circle,hsl(var(--primary)/0.22),transparent_68%)]" />
      <div className="absolute -right-24 top-1/3 h-80 w-80 animate-float rounded-full bg-[radial-gradient(circle,hsl(var(--mastery)/0.14),transparent_68%)] [animation-delay:1.8s]" />
      <div className="absolute -bottom-32 left-1/3 h-72 w-72 animate-drift rounded-full bg-[radial-gradient(circle,hsl(var(--deadline)/0.14),transparent_68%)] [animation-delay:3.6s]" />
      <div className="absolute left-[18%] top-[22%] h-1.5 w-1.5 animate-twinkle rounded-full bg-primary" />
      <div className="absolute right-[24%] top-[14%] h-2 w-2 animate-twinkle rounded-full bg-deadline [animation-delay:0.9s]" />
      <div className="absolute bottom-[26%] left-[62%] h-1.5 w-1.5 animate-twinkle rounded-full bg-mastery [animation-delay:1.6s]" />
      <div className="absolute bottom-[18%] left-[12%] h-1 w-1 animate-twinkle rounded-full bg-primary [animation-delay:2.4s]" />
    </div>
  );
}

const TICKER = [
  "Retrieval beats rereading",
  "10 minutes today beats two hours on Sunday",
  "Test yourself before you feel ready",
  "Marks are earned by points made",
  "Space your reviews, keep the knowledge",
  "Small sessions, every day",
  "Practise the questions you got wrong",
  "Sleep is part of the revision plan",
];

/** A continuously scrolling strip of study truths — live motion at the top of every page. */
export function LiveTicker({ className }) {
  return (
    <div className={cn("relative overflow-hidden border-y border-ink/20 bg-ink py-2 text-white", className)}>
      <div className="flex w-max animate-marquee items-center gap-8 pr-8">
        {[...TICKER, ...TICKER].map((text, i) => (
          <span
            key={`${text}-${i}`}
            className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.16em] text-white/85"
          >
            <span className="h-1.5 w-1.5 rotate-45 animate-twinkle bg-primary" aria-hidden="true" />
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}