/** Mirrors birthday_themes.configuration in the database. */
export interface ThemePalette {
  background: string;
  surface: string;
  primary: string;
  secondary: string;
  on_primary: string;
  text: string;
  muted_text: string;
  border: string;
}

export type ThemeDecoration =
  "sparkles" | "foil" | "petals" | "balloons" | "none" | "stars" | "hearts" | "grid" | "confetti" | "crowns";

export type ThemeLayout =
  "centered" | "framed" | "arch" | "stacked" | "editorial" | "orbit" | "split" | "grid" | "badge" | "crest";

export type ThemeAnimation =
  "drift" | "shimmer" | "fall" | "rise" | "fade" | "twinkle" | "float" | "pulse" | "bounce";

export interface ThemeConfiguration {
  palette: ThemePalette;
  typography: { heading: string; body: string; script: string };
  background: { type: "solid" | "linear" | "radial"; from: string; to: string };
  decoration: ThemeDecoration;
  layout: ThemeLayout;
  animation: ThemeAnimation;
  button: { shape: "pill" | "soft" | "square"; fill: "solid" | "outline" };
}

/** An owner's own choices, layered over a theme. Holds only what differs from it. */
export type Design = {
  [Part in keyof ThemeConfiguration]?: ThemeConfiguration[Part] extends string
    ? ThemeConfiguration[Part]
    : Partial<ThemeConfiguration[Part]>;
};

export interface Theme {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  preview_image: string | null;
  configuration: ThemeConfiguration;
  is_default: boolean;
}
