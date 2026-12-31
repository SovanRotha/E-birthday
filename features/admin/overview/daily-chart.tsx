"use client";

import { type KeyboardEvent, type PointerEvent, useState } from "react";
import { Panel } from "@/components/ui/panel";
import { cn } from "@/lib/cn";
import { countTicks } from "./chart-scale";

interface DailyChartProps {
  title: string;
  /** One and many: "website", "websites". */
  noun: [string, string];
  color: string;
  days: Array<{ date: string; count: number }>;
}

const shortDay = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });

/** One column for each day, with the exact number on hover, on arrow keys and in a table. */
export function DailyChart({ title, noun, color, days }: DailyChartProps) {
  const [active, setActive] = useState<number | null>(null);
  const total = days.reduce((sum, { count }) => sum + count, 0);
  const ticks = countTicks(Math.max(...days.map(({ count }) => count)));
  const top = ticks[ticks.length - 1];
  const describe = (count: number) => `${count.toLocaleString("en")} ${count === 1 ? noun[0] : noun[1]}`;

  function followPointer(event: PointerEvent<HTMLDivElement>) {
    const { left, width } = event.currentTarget.getBoundingClientRect();
    const index = Math.floor(((event.clientX - left) / width) * days.length);
    setActive(Math.min(days.length - 1, Math.max(0, index)));
  }

  function followKeys(event: KeyboardEvent) {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!step) return;
    event.preventDefault();
    setActive((current) => Math.min(days.length - 1, Math.max(0, (current ?? days.length - 1) + step)));
  }

  return (
    <Panel className="min-w-0">
      <h2 className="text-xl">{title}</h2>
      <p className="mt-1 text-sm text-muted">{describe(total)} in the last 30 days</p>

      <div className="mt-6 flex gap-3">
        <div aria-hidden className="relative h-40 w-6 shrink-0 text-right text-xs text-muted tabular-nums">
          {ticks.map((tick) => (
            <span
              key={tick}
              className="absolute right-0 translate-y-1/2"
              style={{ bottom: `${(tick / top) * 100}%` }}
            >
              {tick.toLocaleString("en")}
            </span>
          ))}
        </div>
        <div className="min-w-0 flex-1">
          <div
            role="group"
            tabIndex={0}
            aria-label={`${title} per day. Use the left and right arrow keys to read each day.`}
            onPointerMove={followPointer}
            onPointerDown={followPointer}
            onPointerLeave={() => setActive(null)}
            onKeyDown={followKeys}
            onFocus={() => setActive((current) => current ?? days.length - 1)}
            onBlur={() => setActive(null)}
            className="relative h-40 rounded-sm"
          >
            {ticks.map((tick) => (
              <div
                key={tick}
                className={cn("absolute inset-x-0 h-px", tick === 0 ? "bg-outline" : "bg-line")}
                style={{ bottom: `${(tick / top) * 100}%` }}
              />
            ))}
            <div className="absolute inset-0 flex items-end">
              {days.map(({ date, count }, index) => (
                <div key={date} className="flex h-full flex-1 items-end justify-center px-px">
                  <div
                    className="w-full max-w-6 rounded-t-[4px] transition-[filter]"
                    style={{
                      height: `${(count / top) * 100}%`,
                      background: color,
                      filter: index === active ? "brightness(1.3)" : undefined,
                    }}
                  />
                </div>
              ))}
            </div>
            {active !== null && <Tooltip days={days} index={active} describe={describe} />}
          </div>
          <div aria-hidden className="mt-2 flex justify-between text-xs text-muted">
            <span>{shortDay(days[0].date)}</span>
            <span>{shortDay(days[Math.floor(days.length / 2)].date)}</span>
            <span>{shortDay(days[days.length - 1].date)}</span>
          </div>
        </div>
      </div>

      <details className="mt-4 text-sm">
        <summary className="inline-flex min-h-11 cursor-pointer items-center text-muted hover:text-white">
          Show as a table
        </summary>
        <div className="max-h-56 overflow-y-auto rounded-xl border border-line">
          <table className="w-full">
            <thead className="sticky top-0 bg-card text-left">
              <tr>
                <th className="px-4 py-2 font-medium">Day</th>
                <th className="px-4 py-2 text-right font-medium">{title}</th>
              </tr>
            </thead>
            <tbody>
              {[...days].reverse().map(({ date, count }) => (
                <tr key={date} className="border-t border-line">
                  <td className="px-4 py-2 text-muted">{shortDay(date)}</td>
                  <td className="px-4 py-2 text-right tabular-nums">{count.toLocaleString("en")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </Panel>
  );
}

function Tooltip({
  days,
  index,
  describe,
}: {
  days: DailyChartProps["days"];
  index: number;
  describe: (count: number) => string;
}) {
  const position = ((index + 0.5) / days.length) * 100;

  return (
    <div
      role="status"
      className="pointer-events-none absolute bottom-full z-10 mb-1 rounded-lg border border-line bg-card px-3 py-1.5 text-xs whitespace-nowrap shadow-panel"
      // Slides along its own width, so it never leaves the chart at either end.
      style={{ left: `${position}%`, transform: `translateX(-${position}%)` }}
    >
      <strong className="font-semibold">{describe(days[index].count)}</strong>{" "}
      <span className="text-muted">{shortDay(days[index].date)}</span>
    </div>
  );
}
