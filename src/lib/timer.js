import { useEffect, useRef } from "react";

/**
 * Real time on task. Counts from when the activity opened, or from the last
 * reset, and pauses while the tab is hidden or the phone is locked, so a
 * forgotten tab never becomes study time. Returns whole minutes, at least 1
 * once anything has been done.
 */
export function useActivityTimer() {
  const start = useRef(0);
  const spent = useRef(0);

  const running = () => (start.current ? Date.now() - start.current : 0);

  const begin = () => {
    spent.current = 0;
    start.current = document.hidden ? 0 : Date.now();
  };

  useEffect(() => {
    begin();
    const onVisibility = () => {
      spent.current += running();
      start.current = document.hidden ? 0 : Date.now();
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const elapsed = () => Math.max(1, Math.round((spent.current + running()) / 60000));

  return { peek: elapsed, stop: elapsed, reset: begin };
}