import type { CSSProperties } from "react";
import { themeFont } from "@/lib/theme-fonts";
import type { ThemeConfiguration, ThemeLayout } from "@/types/theme";
import { backgroundFill } from "./background-fill";

/** Exposes a theme to Tailwind classes such as `bg-t-surface` and `font-t-heading`. */
export function themeVariables({ palette, typography, button }: ThemeConfiguration): CSSProperties {
  return {
    "--t-bg": palette.background,
    "--t-surface": palette.surface,
    "--t-primary": palette.primary,
    "--t-secondary": palette.secondary,
    "--t-on-primary": palette.on_primary,
    "--t-text": palette.text,
    "--t-muted": palette.muted_text,
    "--t-border": palette.border,
    "--t-heading": themeFont(typography.heading),
    "--t-body": themeFont(typography.body),
    "--t-script": themeFont(typography.script),
    "--t-radius": { pill: "1.75rem", soft: "1rem", square: "2px" }[button.shape],
  } as CSSProperties;
}

export function backgroundStyle({ background, palette }: ThemeConfiguration): CSSProperties {
  return { background: backgroundFill(background), color: palette.text, fontFamily: themeFont("Inter") };
}

export function themeButtonStyle({ button, palette }: ThemeConfiguration): CSSProperties {
  const solid = button.fill === "solid";

  return {
    borderRadius: { pill: 999, soft: 12, square: 2 }[button.shape],
    border: `1.5px solid ${palette.primary}`,
    background: solid ? palette.primary : "transparent",
    color: solid ? palette.on_primary : palette.primary,
  };
}

interface LayoutStyle {
  /** Places the panel inside the card. */
  frame: string;
  /** Shapes the panel that holds the greeting. */
  panel: string;
  /** Colors taken from the theme, applied to the panel. */
  paint?: (configuration: ThemeConfiguration) => CSSProperties;
}

const surface = ({ palette }: ThemeConfiguration): CSSProperties => ({ background: palette.surface });
const outline = ({ palette }: ThemeConfiguration): CSSProperties => ({ borderColor: palette.primary });

export const layoutStyles: Record<ThemeLayout, LayoutStyle> = {
  centered: { frame: "items-center justify-center p-8 text-center", panel: "w-full" },
  framed: {
    frame: "p-[7%] text-center",
    panel: "flex size-full flex-col justify-center border-4 border-double px-6",
    paint: outline,
  },
  arch: {
    frame: "items-end justify-center px-[13%] pt-[13%] text-center",
    panel: "flex size-full flex-col justify-center rounded-t-full px-6 pt-10",
    paint: surface,
  },
  stacked: {
    frame: "items-end p-[8%] text-center",
    panel: "w-full rounded-[2rem] px-6 py-10 shadow-lg",
    paint: surface,
  },
  editorial: { frame: "items-end p-[9%] text-left", panel: "w-full border-t-2 pt-6", paint: outline },
  orbit: {
    frame: "items-center justify-center text-center",
    panel: "flex aspect-square w-[86%] flex-col justify-center rounded-full border px-10",
    paint: ({ palette }) => ({ borderColor: palette.border, boxShadow: `0 0 0 14px ${palette.border}33` }),
  },
  split: {
    frame: "items-end text-left",
    panel: "flex min-h-[58%] w-full flex-col justify-center px-[10%] py-8",
    paint: surface,
  },
  grid: { frame: "items-start px-[9%] pt-[18%] text-left", panel: "w-full" },
  badge: {
    frame: "items-center p-[8%] text-center",
    panel: "w-full -rotate-2 rounded-3xl border-4 px-5 py-10",
    paint: ({ palette }) => ({
      background: palette.surface,
      borderColor: palette.border,
      boxShadow: `8px 8px 0 ${palette.border}`,
    }),
  },
  crest: {
    frame: "items-center justify-center p-[9%] text-center",
    panel: "flex h-[82%] w-full flex-col justify-center rounded-b-[45%] border-2 px-7 pb-10",
    paint: outline,
  },
};
