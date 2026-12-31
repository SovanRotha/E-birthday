import {
  Alex_Brush,
  Baloo_2,
  Bangers,
  Bodoni_Moda,
  Cinzel,
  Cormorant_Garamond,
  Cormorant_SC,
  Fredoka,
  Jost,
  Lora,
  Marcellus,
  Mr_Dafoe,
  Mrs_Saint_Delafield,
  Nunito,
  Orbitron,
  Pacifico,
  Parisienne,
  Pinyon_Script,
  Sacramento,
  Space_Grotesk,
  Tangerine,
} from "next/font/google";
import { greatVibes, inter, playfair } from "./fonts";

/**
 * Faces used by birthday themes. None are preloaded: the browser downloads a
 * file only when a theme using it is on screen.
 */
const cinzel = Cinzel({ subsets: ["latin"], preload: false });
const pinyonScript = Pinyon_Script({ subsets: ["latin"], weight: "400", preload: false });
const cormorantGaramond = Cormorant_Garamond({ subsets: ["latin"], preload: false });
const lora = Lora({ subsets: ["latin"], preload: false });
const parisienne = Parisienne({ subsets: ["latin"], weight: "400", preload: false });
const baloo2 = Baloo_2({ subsets: ["latin"], preload: false });
const nunito = Nunito({ subsets: ["latin"], preload: false });
const pacifico = Pacifico({ subsets: ["latin"], weight: "400", preload: false });
const jost = Jost({ subsets: ["latin"], preload: false });
const mrsSaintDelafield = Mrs_Saint_Delafield({ subsets: ["latin"], weight: "400", preload: false });
const marcellus = Marcellus({ subsets: ["latin"], weight: "400", preload: false });
const sacramento = Sacramento({ subsets: ["latin"], weight: "400", preload: false });
const bodoniModa = Bodoni_Moda({ subsets: ["latin"], preload: false });
const alexBrush = Alex_Brush({ subsets: ["latin"], weight: "400", preload: false });
const orbitron = Orbitron({ subsets: ["latin"], preload: false });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], preload: false });
const mrDafoe = Mr_Dafoe({ subsets: ["latin"], weight: "400", preload: false });
const fredoka = Fredoka({ subsets: ["latin"], preload: false });
const bangers = Bangers({ subsets: ["latin"], weight: "400", preload: false });
const cormorantSc = Cormorant_SC({ subsets: ["latin"], weight: ["400", "700"], preload: false });
const tangerine = Tangerine({ subsets: ["latin"], weight: ["400", "700"], preload: false });

const families: Record<string, string> = {
  "Playfair Display": playfair.style.fontFamily,
  Inter: inter.style.fontFamily,
  "Great Vibes": greatVibes.style.fontFamily,
  Cinzel: cinzel.style.fontFamily,
  "Pinyon Script": pinyonScript.style.fontFamily,
  "Cormorant Garamond": cormorantGaramond.style.fontFamily,
  Lora: lora.style.fontFamily,
  Parisienne: parisienne.style.fontFamily,
  "Baloo 2": baloo2.style.fontFamily,
  Nunito: nunito.style.fontFamily,
  Pacifico: pacifico.style.fontFamily,
  Jost: jost.style.fontFamily,
  "Mrs Saint Delafield": mrsSaintDelafield.style.fontFamily,
  Marcellus: marcellus.style.fontFamily,
  Sacramento: sacramento.style.fontFamily,
  "Bodoni Moda": bodoniModa.style.fontFamily,
  "Alex Brush": alexBrush.style.fontFamily,
  Orbitron: orbitron.style.fontFamily,
  "Space Grotesk": spaceGrotesk.style.fontFamily,
  "Mr Dafoe": mrDafoe.style.fontFamily,
  Fredoka: fredoka.style.fontFamily,
  Bangers: bangers.style.fontFamily,
  "Cormorant SC": cormorantSc.style.fontFamily,
  Tangerine: tangerine.style.fontFamily,
};

/** Names a theme can use. Mirrors App\Support\ThemeOptions::FONTS. */
export const themeFontNames = Object.keys(families).sort();

/** Resolves a font name stored in the database to a loaded font family. */
export function themeFont(name: string): string {
  return families[name] ?? inter.style.fontFamily;
}
