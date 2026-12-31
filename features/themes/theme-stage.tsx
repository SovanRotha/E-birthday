import type { ReactNode } from "react";
import { Decorations } from "@/components/effects/decorations";
import { cn } from "@/lib/cn";
import type { ThemeConfiguration } from "@/types/theme";
import { backgroundStyle, layoutStyles, themeVariables } from "./theme-style";

interface ThemeStageProps {
  configuration: ThemeConfiguration;
  /** Fills the screen instead of a card. */
  fullScreen?: boolean;
  className?: string;
  /** Sits between the background and the decorations, such as a photo. */
  backdrop?: ReactNode;
  children: ReactNode;
}

/** The background, decorations and framing of a theme, around any greeting. */
export function ThemeStage({
  configuration,
  fullScreen = false,
  className,
  backdrop,
  children,
}: ThemeStageProps) {
  const layout = layoutStyles[configuration.layout];

  return (
    <div
      className={cn("relative isolate overflow-hidden", className)}
      style={{ ...themeVariables(configuration), ...backgroundStyle(configuration) }}
    >
      {backdrop}
      <Decorations
        kind={configuration.decoration}
        animation={configuration.animation}
        palette={configuration.palette}
        scale={fullScreen ? 1.7 : 1}
        // Text in these two layouts has no panel of its own to cover the shapes.
        clearLeft={configuration.layout === "editorial" || configuration.layout === "grid"}
      />
      {/* On wide screens the framing keeps the proportions of a card. */}
      <div className={cn("@container relative size-full", fullScreen && "mx-auto max-w-[80dvh]")}>
        <div className={cn("flex size-full", layout.frame)}>
          <div className={layout.panel} style={layout.paint?.(configuration)}>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

/** Shrinks a name so its longest word fits on one line, even in the widest typeface. */
export function nameSize(name: string, maximum = "3.4rem"): string {
  const longestWord = Math.max(...name.split(/\s+/).map((word) => word.length));
  return `clamp(1.2rem, ${Math.min(12, 72 / longestWord).toFixed(1)}cqw, ${maximum})`;
}
