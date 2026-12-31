import { z } from "zod";
import type { ThemeConfiguration } from "@/types/theme";

const color = z.string().regex(/^#[0-9a-f]{6}$/i, "Use a color like #E9A6B7.");
const font = z.string().min(1);

export const themeSchema = z.object({
  name: z.string().trim().min(1, "Name the theme.").max(100, "Use 100 characters or fewer."),
  description: z.string().max(300, "Use 300 characters or fewer."),
  configuration: z.object({
    palette: z.object({
      background: color,
      surface: color,
      primary: color,
      secondary: color,
      on_primary: color,
      text: color,
      muted_text: color,
      border: color,
    }),
    typography: z.object({ heading: font, body: font, script: font }),
    background: z.object({
      type: z.custom<ThemeConfiguration["background"]["type"]>(),
      from: color,
      to: color,
    }),
    decoration: z.custom<ThemeConfiguration["decoration"]>(),
    layout: z.custom<ThemeConfiguration["layout"]>(),
    animation: z.custom<ThemeConfiguration["animation"]>(),
    button: z.object({
      shape: z.custom<ThemeConfiguration["button"]["shape"]>(),
      fill: z.custom<ThemeConfiguration["button"]["fill"]>(),
    }),
  }),
});
