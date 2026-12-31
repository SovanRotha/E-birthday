"use client";

import { useCallback, useSyncExternalStore } from "react";

const listeners = new Set<() => void>();
/** Used when the browser blocks storage, so settings still work until the page closes. */
const memory = new Map<string, string>();

function read(key: string): string | null {
  try {
    return window.sessionStorage.getItem(key) ?? memory.get(key) ?? null;
  } catch {
    return memory.get(key) ?? null;
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

/** A value remembered until the browser tab is closed. Null until one is set. */
export function useSessionSetting(key: string): [string | null, (value: string) => void] {
  const value = useSyncExternalStore(
    subscribe,
    () => read(key),
    () => null,
  );

  const set = useCallback(
    (next: string) => {
      memory.set(key, next);
      try {
        window.sessionStorage.setItem(key, next);
      } catch {
        // Kept in memory instead.
      }
      listeners.forEach((listener) => listener());
    },
    [key],
  );

  return [value, set];
}
