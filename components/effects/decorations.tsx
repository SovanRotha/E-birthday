import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { ThemeAnimation, ThemeDecoration, ThemePalette } from "@/types/theme";

const shapes: Record<Exclude<ThemeDecoration, "none" | "grid">, ReactNode> = {
  sparkles: (
    <path d="M12 1c.9 6.600 4.400 10.100 11 11-6.600.9-10.100 4.400-11 11-.9-6.600-4.400-10.100-11-11C7.600 11.100 11.100 7.600 12 1Z" />
  ),
  foil: <path d="M12 3 21 12 12 21 3 12Z" />,
  petals: <path d="M12 2c6 4 7.500 12 0 20C4.500 14 6 6 12 2Z" />,
  balloons: (
    <>
      <path d="M12 1c4.200 0 7 3.200 7 7.200 0 4.300-3.800 8-7 8s-7-3.700-7-8C5 4.200 7.800 1 12 1Zm-1.500 15.500h3l.8 1.900H9.700Z" />
      <path d="M12 18.400c1.200 1.800-1.200 3 0 5" fill="none" stroke="currentColor" strokeWidth=".7" />
    </>
  ),
  stars: (
    <path d="m12 2 2.900 6.600 7.100.7-5.400 4.700 1.600 7L12 17.300 5.800 21l1.600-7L2 9.300l7.100-.7Z" />
  ),
  hearts: (
    <path d="M12 21C5 15.500 2 12 2 8.200A5.200 5.200 0 0 1 12 6a5.200 5.200 0 0 1 10 2.200C22 12 19 15.500 12 21Z" />
  ),
  confetti: <rect x="8" y="3" width="8" height="18" rx="2" />,
  crowns: <path d="m3 19-1.500-12 5.700 4.300L12 4l4.800 7.300L22.500 7 21 19Z" />,
};

/**
 * Fixed positions (left %, top %, size px, delay s). They hug the edges so
 * decorations never sit behind the text, and stay identical between the server
 * and the browser.
 */
const positions: ReadonlyArray<readonly [number, number, number, number]> = [
  [7, 9, 26, 0],
  [84, 6, 34, -1.2],
  [91, 27, 18, -3.1],
  [4, 33, 20, -2.3],
  [88, 62, 28, -4.2],
  [6, 68, 32, -0.7],
  [15, 88, 20, -3.6],
  [78, 88, 24, -1.9],
  [46, 4, 16, -2.7],
  [52, 93, 16, -0.4],
];

interface DecorationsProps {
  kind: ThemeDecoration;
  animation: ThemeAnimation;
  palette: ThemePalette;
  /** Multiplies the size of each shape, for areas larger than a card. */
  scale?: number;
  /** Leaves out the lower shapes on phones, where text fills the full width. */
  clearOnPhones?: boolean;
  /** Keeps the left side free, where some layouts put their text. */
  clearLeft?: boolean;
}

export function Decorations({
  kind,
  animation,
  palette,
  scale = 1,
  clearOnPhones = false,
  clearLeft = false,
}: DecorationsProps) {
  if (kind === "none") return null;
  if (kind === "grid") return <NeonGrid palette={palette} />;

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {positions.map(([left, top, size, delay], index) => (
        <svg
          key={index}
          viewBox="0 0 24 24"
          fill="currentColor"
          className={cn(
            "absolute",
            clearOnPhones && top > 50 && "max-sm:hidden",
            clearLeft && left < 40 && "hidden",
          )}
          style={{
            left: `${left}%`,
            top: `${top}%`,
            width: size * scale,
            height: size * scale,
            rotate: kind === "confetti" ? `${index * 37}deg` : undefined,
            color: index % 3 === 0 ? palette.secondary : palette.primary,
            opacity: 0.85,
            animation: `decor-${animation} ${5 + (index % 4)}s ease-in-out ${delay}s infinite`,
          }}
        >
          {shapes[kind]}
        </svg>
      ))}
    </div>
  );
}

/** One shape of the theme, used as a small ornament. Themes without shapes get none. */
export function Ornament({ kind, className }: { kind: ThemeDecoration; className?: string }) {
  if (kind === "none" || kind === "grid") return null;

  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" className={className}>
      {shapes[kind]}
    </svg>
  );
}

function NeonGrid({ palette }: { palette: ThemePalette }) {
  const lines: CSSProperties = {
    backgroundImage: `linear-gradient(${palette.secondary} 1px, transparent 1px), linear-gradient(90deg, ${palette.secondary} 1px, transparent 1px)`,
    backgroundSize: "28px 28px",
    transform: "perspective(180px) rotateX(58deg)",
    maskImage: "linear-gradient(transparent, #000 70%)",
    animation: "decor-pulse 4s ease-in-out infinite",
  };

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute -inset-x-1/2 bottom-0 h-1/2 origin-bottom opacity-70" style={lines} />
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{ boxShadow: `0 0 60px 20px ${palette.primary}66` }}
      />
    </div>
  );
}
