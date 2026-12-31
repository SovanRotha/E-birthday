import { Decorations } from "@/components/effects/decorations";
import { backgroundStyle } from "@/features/themes/theme-style";
import type { ThemeConfiguration } from "@/types/theme";

const glow = {
  background: `radial-gradient(46rem circle at 8% 22%, color-mix(in srgb, var(--t-primary) 17%, transparent), transparent 70%),
    radial-gradient(42rem circle at 94% 78%, color-mix(in srgb, var(--t-secondary) 15%, transparent), transparent 70%)`,
};

/** Stays in place behind every section: the theme's background, two soft lights and faint decorations. */
export function PageBackdrop({ theme }: { theme: ThemeConfiguration }) {
  return (
    <div aria-hidden className="fixed inset-0 -z-10" style={backgroundStyle(theme)}>
      <div className="absolute inset-0" style={glow} />
      {theme.decoration !== "grid" && (
        // Mirrored, so they don't line up with the ones around the greeting.
        <div className="absolute inset-0 -scale-x-100 opacity-30 max-lg:hidden">
          <Decorations
            kind={theme.decoration}
            animation={theme.animation}
            palette={theme.palette}
            scale={1.1}
          />
        </div>
      )}
    </div>
  );
}
