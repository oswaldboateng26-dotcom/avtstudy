import { useEffect, useRef } from "react";

/**
 * Real time on task. Counts from when the activity opened — or from the last
 * reset — so the minutes a session records are the minutes the student actually
 * spent, never an estimate. Returns whole minutes, at least 1 once anything has
 * been done.
 */
export function useActivityTimer() {
  const start = useRef(0);

  const begin = () => {
    start.current = Date.now();
  };

  useEffect(() => {
    begin();
    return () => {
      start.current = 0;
    };
  }, []);

  const elapsed = () => {
    if (!start.current) return 1;
    return Math.max(1, Math.round((Date.now() - start.current) / 60000));
  };

  return { peek: elapsed, stop: elapsed, reset: begin };
}