import type { ReactNode } from "react";
import { Notice } from "@/components/ui/notice";
import { contrast } from "@/lib/contrast";
import type { ThemeConfiguration } from "@/types/theme";

/** The least that text needs to stay readable (WCAG AA). */
const MINIMUM = 4.5;

/** Warns, but never stops saving: decorative pairs may be a choice. */
export function ContrastWarnings({
  configuration,
  advice,
}: {
  configuration: ThemeConfiguration;
  /** Where to fix it, when that is somewhere else. */
  advice?: ReactNode;
}) {
  const { palette, background, button } = configuration;
  const behind = background.type === "solid" ? [background.from] : [background.from, background.to];
  const pairs: Array<[string, string, string[]]> = [
    ["Text on the page", palette.text, [palette.background, ...behind]],
    ["Text on cards", palette.text, [palette.surface]],
    ["Quiet text on the page", palette.muted_text, [palette.background, ...behind]],
    ["Quiet text on cards", palette.muted_text, [palette.surface]],
    button.fill === "solid"
      ? ["Text on accent", palette.on_primary, [palette.primary]]
      : ["Accent on the page", palette.primary, [palette.background]],
  ];
  const weak = pairs
    .map(([label, front, backs]) => [label, Math.min(...backs.map((back) => contrast(front, back)))] as const)
    .filter(([, ratio]) => ratio < MINIMUM);

  if (weak.length === 0) return null;

  return (
    <Notice tone="error">
      <p>Hard to read. Aim for {MINIMUM} or more:</p>
      <ul className="mt-1">
        {weak.map(([label, ratio]) => (
          <li key={label}>
            {label}: {ratio.toFixed(1)}
          </li>
        ))}
      </ul>
      {advice}
    </Notice>
  );
}
