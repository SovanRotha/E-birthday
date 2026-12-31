import type { Design, ThemeConfiguration } from "@/types/theme";

/** A theme with an owner's own choices on top. The API does the same for visitors. */
export function withDesign(theme: ThemeConfiguration, design: Design): ThemeConfiguration {
  return {
    ...theme,
    ...design,
    palette: { ...theme.palette, ...design.palette },
    typography: { ...theme.typography, ...design.typography },
    background: { ...theme.background, ...design.background },
    button: { ...theme.button, ...design.button },
  };
}

/** The reverse: only what `wanted` does differently, so everything else keeps following the theme. */
export function designFrom(theme: ThemeConfiguration, wanted: ThemeConfiguration): Design {
  const same = (first: string, second: string) => first.toLowerCase() === second.toLowerCase();

  return Object.fromEntries(
    (Object.keys(theme) as Array<keyof ThemeConfiguration>).flatMap((part): Array<[string, unknown]> => {
      const original: string | object = theme[part];
      const chosen: string | object = wanted[part];
      if (typeof original === "string") return original === chosen ? [] : [[part, chosen]];

      const values = original as Record<string, string>;
      const changed = Object.entries(chosen).filter(([name, value]) => !same(value, values[name]));
      return changed.length > 0 ? [[part, Object.fromEntries(changed)]] : [];
    }),
  );
}
