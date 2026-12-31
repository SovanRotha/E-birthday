import type { ThemeConfiguration, ThemePalette } from "@/types/theme";

type Options<T extends string> = ReadonlyArray<{ value: T; label: string }>;

/** Everything a theme can be made of. Mirrors App\Support\ThemeOptions. */
export const colors: ReadonlyArray<{ name: keyof ThemePalette; label: string }> = [
  { name: "background", label: "Page" },
  { name: "surface", label: "Cards" },
  { name: "text", label: "Text" },
  { name: "muted_text", label: "Quiet text" },
  { name: "primary", label: "Accent" },
  { name: "on_primary", label: "Text on accent" },
  { name: "secondary", label: "Second accent" },
  { name: "border", label: "Lines" },
];

export const backgrounds: Options<ThemeConfiguration["background"]["type"]> = [
  { value: "solid", label: "One color" },
  { value: "linear", label: "Top to bottom" },
  { value: "radial", label: "Glow" },
];

export const decorations: Options<ThemeConfiguration["decoration"]> = [
  { value: "none", label: "None" },
  { value: "sparkles", label: "Sparkles" },
  { value: "foil", label: "Gold foil" },
  { value: "petals", label: "Petals" },
  { value: "balloons", label: "Balloons" },
  { value: "stars", label: "Stars" },
  { value: "hearts", label: "Hearts" },
  { value: "confetti", label: "Confetti" },
  { value: "crowns", label: "Crowns" },
  { value: "grid", label: "Neon grid" },
];

export const layouts: Options<ThemeConfiguration["layout"]> = [
  { value: "centered", label: "Centered" },
  { value: "framed", label: "Double frame" },
  { value: "arch", label: "Arch" },
  { value: "stacked", label: "Card at the bottom" },
  { value: "editorial", label: "Magazine" },
  { value: "orbit", label: "Circle" },
  { value: "split", label: "Half and half" },
  { value: "grid", label: "Top left" },
  { value: "badge", label: "Tilted badge" },
  { value: "crest", label: "Crest" },
];

export const animations: Options<ThemeConfiguration["animation"]> = [
  { value: "drift", label: "Drift" },
  { value: "shimmer", label: "Shimmer" },
  { value: "fall", label: "Fall" },
  { value: "rise", label: "Rise" },
  { value: "fade", label: "Still" },
  { value: "twinkle", label: "Twinkle" },
  { value: "float", label: "Float" },
  { value: "pulse", label: "Pulse" },
  { value: "bounce", label: "Bounce" },
];

export const buttonShapes: Options<ThemeConfiguration["button"]["shape"]> = [
  { value: "pill", label: "Round" },
  { value: "soft", label: "Soft corners" },
  { value: "square", label: "Square" },
];

export const buttonFills: Options<ThemeConfiguration["button"]["fill"]> = [
  { value: "solid", label: "Filled" },
  { value: "outline", label: "Outline" },
];
