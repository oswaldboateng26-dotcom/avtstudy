import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";

/**
 * Pause state for a strip that moves on its own (WCAG 2.2.2).
 *
 * `paused` starts false so the server and the first client render agree; the
 * reduced-motion preference is then applied in an effect, which leaves the
 * strip still for those visitors with no hydration mismatch.
 *
 * Each strip calls this hook itself, so the controls on a page are independent:
 * pausing one never stops the other.
 */
export function useMarqueePause() {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPaused(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  return { paused, toggle: () => setPaused((p) => !p) };
}

/**
 * The pause control itself.
 *
 * A native <button>, so Enter and Space toggle it without extra key handling,
 * and it sits outside the aria-hidden moving content so it stays in the
 * accessibility tree. The name describes the action and the strip it belongs
 * to, and aria-pressed reports whether that strip is currently stopped.
 *
 * It is always rendered. Hiding it when reduced motion is on was the reason a
 * keyboard test could not find the second control at all.
 */
export default function MarqueePause({ paused, onToggle, label = "moving", className = "" }) {
  const action = paused ? "Resume" : "Pause";

  // The visible circle stays 28px so it fits inside the strip; the ::after
  // layer extends the tappable area to 44px without moving or resizing it.
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={paused ? "true" : "false"}
      aria-label={`${action} the ${label} strip`}
      title={`${action} the ${label} strip`}
      className={`absolute right-2 top-1/2 z-10 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-ink/85 text-white ring-1 ring-white/30 transition-colors after:absolute after:-inset-2 after:content-[''] hover:bg-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-ink ${className}`}
    >
      {paused ? <Play className="h-3.5 w-3.5" aria-hidden="true" /> : <Pause className="h-3.5 w-3.5" aria-hidden="true" />}
    </button>
  );
}