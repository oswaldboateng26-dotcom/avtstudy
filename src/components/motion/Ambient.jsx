import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import MarqueePause, { useMarqueePause } from "@/components/site/MarqueePause";

/**
 * Always-moving background: soft light orbs drifting behind the page plus a few
 * twinkling dots. Pure CSS animation, so it needs no scroll trigger.
 *
 * It mounts after the first paint. Seven layers animating forever are the most
 * expensive thing on every screen and none of it is content, so it no longer
 * competes with the page's own first render. It sits in the two layouts rather
 * than in a page, so a route change does not remount it, and because it is
 * fixed it contributes nothing to layout at any point — nothing shifts when it
 * appears. Reduced motion is handled in CSS, which stops the animations and
 * leaves the orbs in place.
 */
export function AmbientBackdrop({ className }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const start = () => setVisible(true);

    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(start, { timeout: 2000 });
      return () => window.cancelIdleCallback(id);
    }

    const id = window.setTimeout(start, 1000);
    return () => window.clearTimeout(id);
  }, []);

  if (!visible) return null;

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

/**
 * A scrolling strip of study truths at the top of every page.
 *
 * The words are decorative — the same advice appears in the page itself — so the
 * moving content is hidden from assistive technology and the pause control stays
 * reachable. Reduced motion stops the strip on its first frame, and the control
 * stays in place: every page keeps the same two controls wherever a visitor is.
 */
export function LiveTicker({ className }) {
  const { paused, toggle } = useMarqueePause();

  return (
    <div className={cn("relative overflow-hidden border-y border-ink/20 bg-ink py-2 text-white", className)}>
      <div
        aria-hidden="true"
        className="flex w-max animate-marquee items-center gap-8 pr-10"
        style={{ animationPlayState: paused ? "paused" : "running" }}
      >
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
      <MarqueePause paused={paused} onToggle={toggle} label="study tips" />
    </div>
  );
}