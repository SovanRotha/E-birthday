import type { ThemeLayout } from "@/types/theme";

interface PageLayout {
  /** Left-aligned themes put the photo beside the greeting on wide screens. */
  align: "center" | "left";
  /** Shape and border of the main photo. */
  photo: string;
}

/** How each theme layout carries over from the opening card to the full page. */
export const pageLayouts: Record<ThemeLayout, PageLayout> = {
  centered: {
    align: "center",
    photo:
      "aspect-square rounded-full border-2 border-t-secondary outline-1 outline-offset-8 outline-t-primary/50",
  },
  framed: { align: "center", photo: "aspect-[4/5] border-8 border-double border-t-primary" },
  arch: { align: "center", photo: "aspect-[3/4] rounded-t-full border-[10px] border-t-surface shadow-xl" },
  stacked: {
    align: "center",
    photo: "aspect-square rotate-3 rounded-[2.5rem] border-[10px] border-t-surface shadow-xl",
  },
  editorial: { align: "left", photo: "aspect-[3/4]" },
  orbit: {
    align: "center",
    photo:
      "aspect-square rounded-full border border-t-primary shadow-[0_0_0_18px_color-mix(in_srgb,var(--t-border)_35%,transparent),0_0_0_40px_color-mix(in_srgb,var(--t-border)_18%,transparent)]",
  },
  split: { align: "left", photo: "aspect-[4/5] rounded-theme" },
  grid: {
    align: "left",
    photo: "aspect-[4/5] border-2 border-t-primary shadow-[0_0_50px_-6px] shadow-t-primary/70",
  },
  badge: {
    align: "center",
    photo:
      "aspect-square -rotate-3 rounded-3xl border-4 border-t-border shadow-[10px_10px_0] shadow-t-border",
  },
  crest: { align: "center", photo: "aspect-[4/5] rounded-b-[45%] border-4 border-t-primary" },
};
