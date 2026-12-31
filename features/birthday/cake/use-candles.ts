"use client";

import { useCallback, useEffect, useState } from "react";

export type CandleState = "unlit" | "lit" | "out";

const SECONDS_PER_CANDLE = 0.32;

/** Tracks the candles. While `blowing` is true, lit ones go out one after another. */
export function useCandles(count: number, onAllOut: () => void) {
  const [candles, setCandles] = useState<CandleState[]>(() => Array(count).fill("unlit"));
  const [blowing, setBlowing] = useState(false);

  const allLit = candles.every((candle) => candle === "lit");
  const anyLit = candles.includes("lit");
  const allOut = candles.every((candle) => candle === "out");
  // Blowing starts once every candle burns, and continues until none does.
  const canBlow = anyLit && !candles.includes("unlit");
  const isBlowing = blowing && canBlow;

  useEffect(() => {
    if (!isBlowing) return;
    const timer = window.setTimeout(() => {
      const next = candles.indexOf("lit");
      const updated = candles.map((candle, index) => (index === next ? "out" : candle));
      setCandles(updated);
      if (!updated.includes("lit")) {
        setBlowing(false);
        onAllOut();
      }
    }, SECONDS_PER_CANDLE * 1000);
    return () => window.clearTimeout(timer);
  }, [candles, isBlowing, onAllOut]);

  const light = useCallback(
    (index: number) =>
      // Relighting one candle after the wish starts over with a fresh cake.
      setCandles((current) => {
        const base = current.every((candle) => candle === "out")
          ? current.map(() => "unlit" as const)
          : current;
        return base.map((candle, i) => (i === index ? "lit" : candle));
      }),
    [],
  );

  const lightAll = useCallback(() => setCandles((current) => current.map(() => "lit")), []);

  return { candles, allLit, anyLit, allOut, canBlow, isBlowing, light, lightAll, setBlowing };
}
