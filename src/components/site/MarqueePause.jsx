import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";

/**
 * Pause state for a strip that moves on its own (WCAG 2.2.2).
 *
 * The reduced-motion preference is read after mount rather than during render,
 * so the server and the first client render agree and there is no hydration
 * mismatch. When it is set, the strip starts still and the control is hidden,
 * because there is nothing left to pause.
 */
export function useMarqueePause() {
  const [paused, setPaused] = useState(false);
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduce(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  return {
    paused: paused || reduce,
    showControl: !reduce,
    toggle: () => setPaused((p) => !p),
  };
}

/**
 * The pause control itself. A real button, outside the aria-hidden moving
 * content, so it is reachable by keyboard and announced by a screen reader.
 */
export default function MarqueePause({ paused, onToggle, className = "" }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={paused}
      aria-label={paused ? "Play the moving strip" : "Pause the moving strip"}
      className={`absolute right-2 top-1/2 z-10 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-ink/85 text-white ring-1 ring-white/30 transition-colors hover:bg-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${className}`}
    >
      {paused ? <Play className="h-3.5 w-3.5" aria-hidden="true" /> : <Pause className="h-3.5 w-3.5" aria-hidden="true" />}
    </button>
  );
}