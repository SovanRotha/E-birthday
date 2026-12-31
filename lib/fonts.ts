import { Great_Vibes, Inter, Playfair_Display } from "next/font/google";

/** The three faces of the platform itself. Theme faces live in theme-fonts.ts. */
export const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
export const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });
export const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-great-vibes",
  preload: false,
});
