"use client";

import { useSyncExternalStore } from "react";

function subscribe(tick: () => void) {
  const timer = window.setInterval(tick, 250);
  return () => window.clearInterval(timer);
}

const currentSecond = () => Math.floor(Date.now() / 1000);

/** The current time in whole seconds. Null on the server and during hydration. */
export function useNow(): number | null {
  return useSyncExternalStore(subscribe, currentSecond, () => null);
}
