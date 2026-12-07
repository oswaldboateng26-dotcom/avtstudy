import { useEffect, useRef } from "react";

/**
 * Real time on task. Counts from when the activity opened (not from an estimate),
 * so the minutes a session records are the minutes the student actually spent.
 * Returns whole minutes, at least 1 once anything has been done.
 */
export function useActivityTimer() {
  const start = useRef(0);

  useEffect(() => {
    start.current = Date.now();
    return () => {
      start.current = 0;
    };
  }, []);

  const elapsed = () => {
    if (!start.current) return 1;
    return Math.max(1, Math.round((Date.now() - start.current) / 60000));
  };

  return { peek: elapsed, stop: elapsed };
}