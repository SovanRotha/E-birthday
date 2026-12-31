import { type KeyboardEvent, type MouseEvent, useId } from "react";
import type { CakeDesign } from "@/types/website";
import type { CandleState } from "./use-candles";

interface Tier {
  top: number;
  width: number;
  height: number;
}

interface Look {
  tiers: Tier[];
  side: string;
  top: string;
  icing: string;
  accent: string;
}

/** Bottom tier first. Themed colors are softened toward white so they read as icing. */
const looks: Record<CakeDesign, Look> = {
  tiered: {
    tiers: [
      { top: 232, width: 290, height: 92 },
      { top: 152, width: 196, height: 82 },
    ],
    side: "color-mix(in srgb, var(--t-primary) 42%, white)",
    top: "color-mix(in srgb, var(--t-primary) 14%, white)",
    icing: "color-mix(in srgb, var(--t-primary) 8%, white)",
    accent: "var(--t-secondary)",
  },
  chocolate: {
    tiers: [{ top: 188, width: 260, height: 136 }],
    side: "#7a4a31",
    top: "#4a2819",
    icing: "#3b1e12",
    accent: "#f0cf8e",
  },
  berry: {
    tiers: [{ top: 180, width: 250, height: 144 }],
    side: "#eec58d",
    top: "#fff8ec",
    icing: "#fffaf1",
    accent: "#c22743",
  },
};

const CENTER = 200;
const rimHeight = (width: number) => width * 0.115;

interface CakeArtProps {
  design: CakeDesign;
  candles: CandleState[];
  blowing?: boolean;
  /** Makes unlit candles clickable. Leave out for a picture of a cake. */
  onLight?: (index: number) => void;
  className?: string;
}

export function CakeArt({ design, candles, blowing = false, onLight, className }: CakeArtProps) {
  const id = useId();
  const look = looks[design];
  const topTier = look.tiers[look.tiers.length - 1];
  const places = placeCandles(candles.length, topTier);

  /** Candles stand close together, so a tap lights the unlit one whose wick is nearest. */
  function lightNearest(event: MouseEvent<SVGElement>) {
    const screen = event.currentTarget.ownerSVGElement?.getScreenCTM();
    if (!screen || !onLight) return;

    const tap = new DOMPoint(event.clientX, event.clientY).matrixTransform(screen.inverse());
    const distance = (place: { x: number; y: number }) =>
      Math.hypot(place.x - tap.x, place.y - WICK_HEIGHT - tap.y);
    const [nearest] = places
      .filter(({ index }) => candles[index] !== "lit")
      .sort((a, b) => distance(a) - distance(b));
    if (nearest) onLight(nearest.index);
  }

  return (
    <svg
      viewBox="0 40 400 320"
      className={className}
      {...(onLight ? { role: "group", "aria-label": "Birthday cake" } : { "aria-hidden": true })}
    >
      <defs>
        <linearGradient id={`${id}-shade`}>
          <stop offset="0" stopColor="#000" stopOpacity=".26" />
          <stop offset=".22" stopColor="#fff" stopOpacity=".16" />
          <stop offset=".55" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".32" />
        </linearGradient>
        <radialGradient id={`${id}-glow`}>
          <stop offset="0" stopColor="#ffd98a" stopOpacity=".75" />
          <stop offset="1" stopColor="#ffb84a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-flame`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#ff8a2b" />
          <stop offset=".5" stopColor="#ffc94d" />
          <stop offset="1" stopColor="#fff6cf" />
        </linearGradient>
      </defs>

      {/* stand */}
      <path d="M176 334h48l14 18H162Z" fill="color-mix(in srgb, var(--t-secondary) 60%, white)" />
      <ellipse
        cx={CENTER}
        cy="332"
        rx="178"
        ry="17"
        fill="color-mix(in srgb, var(--t-secondary) 72%, black)"
      />
      <ellipse
        cx={CENTER}
        cy="327"
        rx="178"
        ry="17"
        fill="color-mix(in srgb, var(--t-secondary) 45%, white)"
      />

      {look.tiers.map((tier) => (
        <TierArt key={tier.top} tier={tier} look={look} design={design} shade={`url(#${id}-shade)`} />
      ))}

      {places.map(({ index, x, y }) => (
        <Candle
          key={index}
          number={index + 1}
          x={x}
          y={y}
          state={candles[index]}
          blowing={blowing}
          glow={`url(#${id}-glow)`}
          flame={`url(#${id}-flame)`}
          onLight={onLight && (() => onLight(index))}
          onTap={lightNearest}
        />
      ))}
    </svg>
  );
}

/** How far above its foot a candle's wick is. */
const WICK_HEIGHT = 50;

/** Server and browser disagree on the last digits of sines, which breaks hydration. */
const round = (value: number) => Math.round(value * 100) / 100;

function TierArt({
  tier,
  look,
  design,
  shade,
}: {
  tier: Tier;
  look: Look;
  design: CakeDesign;
  shade: string;
}) {
  const { top, width, height } = tier;
  const rx = width / 2;
  const ry = rimHeight(width);
  const left = CENTER - rx;
  const body = `M${left} ${top}v${height}a${rx} ${ry} 0 0 0 ${width} 0v${-height}Z`;
  const rimY = (x: number) => round(top + ry * Math.sqrt(Math.max(0, 1 - ((x - CENTER) / rx) ** 2)));

  const drips = Array.from({ length: Math.round(width / 26) }, (_, i, all = Math.round(width / 26)) => ({
    x: left + (width / all) * (i + 0.5),
    // A fixed, uneven rhythm looks poured rather than printed.
    length: [20, 34, 15, 42, 25, 12, 37][i % 7] * (design === "berry" ? 0.35 : 0.8),
  }));

  return (
    <g>
      <path d={body} fill={look.side} />
      {design === "berry" &&
        [0.34, 0.68].map((at) => (
          <path
            key={at}
            d={`M${left} ${top + height * at}a${rx} ${ry} 0 0 0 ${width} 0`}
            fill="none"
            stroke={look.icing}
            strokeWidth="13"
          />
        ))}
      {design === "tiered" &&
        Array.from({ length: Math.round(width / 21) }, (_, i, all = Math.round(width / 21)) => {
          const x = left + (width / all) * (i + 0.5);
          return <circle key={i} cx={x} cy={rimY(x) + height - 6} r="6.5" fill={look.accent} />;
        })}

      {/* icing running over the edge */}
      <path
        d={`M${left} ${top}a${rx} ${ry} 0 0 0 ${width} 0v7a${rx} ${ry} 0 0 1 ${-width} 0Z`}
        fill={look.icing}
      />
      {drips.map(({ x, length }) => (
        <rect key={x} x={x - 7} y={rimY(x) - 4} width="14" height={length + 8} rx="7" fill={look.icing} />
      ))}
      <path d={body} fill={shade} />
      <ellipse cx={CENTER} cy={top} rx={rx} ry={ry} fill={look.top} />

      {design !== "tiered" &&
        Array.from({ length: 13 }, (_, i) => {
          const angle = (i / 13) * Math.PI * 2;
          const x = round(CENTER + Math.cos(angle) * rx * 0.88);
          const y = round(top + Math.sin(angle) * ry * 0.8 - 3);
          const berry = i % 3 === 0 ? "#3f4c9a" : look.accent;
          return (
            <g key={i}>
              <circle
                cx={x}
                cy={y}
                r={design === "berry" ? 8.5 : 5}
                fill={design === "berry" ? berry : look.accent}
              />
              <circle cx={x - 2} cy={y - 2.5} r="1.8" fill="#fff" opacity=".7" />
            </g>
          );
        })}
    </g>
  );
}

/** Spreads candles over the top of the cake, back ones first so front ones overlap them. */
function placeCandles(count: number, { top, width }: Tier) {
  const rx = (width / 2) * 0.66;
  const ry = rimHeight(width) * 0.5;

  return Array.from({ length: count }, (_, index) => {
    if (count <= 5) {
      const across = count === 1 ? 0 : (index / (count - 1)) * 2 - 1;
      return { index, x: round(CENTER + across * rx), y: round(top + ry * 0.7 * (1 - across * across)) };
    }
    // The quarter step keeps front candles from standing exactly before back ones.
    const angle = Math.PI + ((index + 0.25) / count) * Math.PI * 2;
    return { index, x: round(CENTER + Math.cos(angle) * rx), y: round(top + Math.sin(angle) * ry) };
  }).sort((a, b) => a.y - b.y);
}

interface CandleProps {
  number: number;
  x: number;
  y: number;
  state: CandleState;
  blowing: boolean;
  glow: string;
  flame: string;
  onLight?: () => void;
  onTap: (event: MouseEvent<SVGElement>) => void;
}

function Candle({ number, x, y, state, blowing, glow, flame, onLight, onTap }: CandleProps) {
  const interactive = onLight && state !== "lit";

  return (
    <g
      transform={`translate(${x} ${y})`}
      pointerEvents={interactive ? undefined : "none"}
      {...(onLight && {
        role: "img",
        "aria-label": `Candle ${number}, ${state === "lit" ? "lit" : "not lit"}`,
      })}
      {...(interactive && {
        role: "button",
        "aria-label": `Light candle ${number}`,
        tabIndex: 0,
        onClick: onTap,
        onKeyDown: (event: KeyboardEvent) => {
          if (event.key !== "Enter" && event.key !== " ") return;
          event.preventDefault();
          onLight();
        },
        className: "cursor-pointer outline-offset-2 outline-t-primary",
      })}
    >
      {/* generous invisible touch area */}
      <rect x="-15" y="-82" width="30" height="86" fill="transparent" />
      <rect x="-4.5" y="-46" width="9" height="47" rx="2" fill="#fff" />
      {[-40, -27, -14].map((stripe) => (
        <path key={stripe} d={`M-4.500 ${stripe + 6}l9-7v5l-9 7Z`} fill="var(--t-primary)" />
      ))}
      <path d="M0-46v-7" stroke="#4b3a34" strokeWidth="1.600" strokeLinecap="round" />

      {state === "lit" && (
        <>
          <circle cy="-60" r="34" fill={glow} />
          <path
            d="M0-79c5 7 7.500 11 7.500 16.500a7.500 7.500 0 0 1-15 0C-7.500-68-5-72 0-79Z"
            fill={flame}
            style={{
              transformOrigin: "0 -54px",
              animation: blowing
                ? "flame-blown 0.16s linear infinite"
                : `flame ${0.8 + (number % 4) * 0.13}s ease-in-out infinite`,
            }}
          />
        </>
      )}
      {state === "out" && (
        <path
          d="M0-55c-5-6 5-9 0-16s4-8 1-14"
          fill="none"
          stroke="var(--t-muted)"
          strokeWidth="2.500"
          strokeLinecap="round"
          opacity="0"
          style={{ transformOrigin: "0 -55px", animation: "smoke 1.8s ease-out" }}
        />
      )}
    </g>
  );
}
