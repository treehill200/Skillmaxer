"use client";

import * as React from "react";

/**
 * Hydration-safe localStorage hook. Returns the fallback value on the
 * server and first client render, then syncs with localStorage.
 */
export function useLocalStorage<T>(
  key: string,
  fallback: T
): [T, (value: T | ((prev: T) => T)) => void, boolean] {
  const [value, setValue] = React.useState<T>(fallback);
  const [hydrated, setHydrated] = React.useState(false);

  // One-time post-mount sync with localStorage; intentional, since reading
  // storage during render would mismatch the server-rendered markup.
  React.useEffect(() => {
    try {
      const raw = window.localStorage.getItem(key);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (raw !== null) setValue(JSON.parse(raw) as T);
    } catch {
      // Ignore malformed stored values.
    }
    setHydrated(true);
  }, [key]);

  const set = React.useCallback(
    (next: T | ((prev: T) => T)) => {
      setValue((prev) => {
        const resolved = typeof next === "function" ? (next as (p: T) => T)(prev) : next;
        try {
          window.localStorage.setItem(key, JSON.stringify(resolved));
        } catch {
          // Storage unavailable — keep in-memory value.
        }
        return resolved;
      });
    },
    [key]
  );

  return [value, set, hydrated];
}
