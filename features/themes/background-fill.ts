import type { ThemeConfiguration } from "@/types/theme";

/** The theme's background as a CSS value. */
export function backgroundFill({ type, from, to }: ThemeConfiguration["background"]): string {
  return {
    solid: from,
    linear: `linear-gradient(165deg, ${from}, ${to})`,
    radial: `radial-gradient(circle at 50% 25%, ${from}, ${to} 75%)`,
  }[type];
}
