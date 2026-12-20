import { useEffect, useRef } from "react";

// Calls `callback` now and then every `ms` milliseconds while `enabled` is true.
export function usePolling(callback, ms, enabled = true) {
  const saved = useRef(callback);
  useEffect(() => {
    saved.current = callback;
  }, [callback]);

  useEffect(() => {
    if (!enabled) return undefined;
    saved.current();
    const timer = setInterval(() => {
      if (!document.hidden) saved.current();
    }, ms);
    return () => clearInterval(timer);
  }, [ms, enabled]);
}
