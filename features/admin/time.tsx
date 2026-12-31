"use client";

import { useHydrated } from "@/hooks/use-hydrated";

const day = (date: Date, timeZone?: string) =>
  date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone });

const steps = [
  ["minute", 60],
  ["hour", 3600],
  ["day", 86400],
] as const;

function ago(date: Date): string {
  const seconds = (Date.now() - date.getTime()) / 1000;
  if (seconds < 60) return "just now";
  if (seconds > 7 * 86400) return day(date);
  const [unit, size] = [...steps].reverse().find(([, size]) => seconds >= size) ?? steps[0];
  return new Intl.RelativeTimeFormat("en", { numeric: "auto" }).format(-Math.floor(seconds / size), unit);
}

/** "5 minutes ago", with the exact time on hover. The server can't know the reader's timezone. */
export function Time({ value }: { value: string }) {
  const hydrated = useHydrated();
  const date = new Date(value);

  return (
    <time dateTime={value} title={hydrated ? date.toLocaleString("en-GB") : undefined}>
      {hydrated ? ago(date) : day(date, "UTC")}
    </time>
  );
}
