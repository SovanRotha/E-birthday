"use client";

import { motion } from "framer-motion";

interface GiftBoxProps {
  title: string;
  /** Alternates the colors of neighboring boxes. */
  alternate: boolean;
  opened: boolean;
  onOpen: (origin: { x: number; y: number }) => void;
}

export function GiftBox({ title, alternate, opened, onOpen }: GiftBoxProps) {
  const paper = alternate ? "var(--t-secondary)" : "var(--t-primary)";
  const ribbon = alternate ? "var(--t-primary)" : "var(--t-secondary)";
  const light = `color-mix(in srgb, ${paper} 82%, white)`;
  const dark = `color-mix(in srgb, ${paper} 80%, black)`;

  return (
    <button
      type="button"
      onClick={(event) => {
        const box = event.currentTarget.getBoundingClientRect();
        onOpen({ x: box.left + box.width / 2, y: box.top + box.height * 0.35 });
      }}
      className="group block w-full rounded-theme p-2 text-center outline-t-primary"
    >
      <motion.svg
        aria-hidden
        viewBox="0 0 200 200"
        className="mx-auto w-full max-w-56 overflow-visible"
        whileHover={opened ? undefined : { rotate: [0, -3, 3, -2, 2, 0], transition: { duration: 0.6 } }}
      >
        <ellipse cx="100" cy="186" rx="76" ry="9" fill="#000" opacity=".22" />
        <rect x="32" y="88" width="136" height="96" rx="5" fill={paper} />
        <rect x="32" y="88" width="136" height="13" fill={dark} opacity=".55" />
        <rect x="88" y="88" width="24" height="96" fill={ribbon} />
        {opened && <ellipse cx="100" cy="88" rx="66" ry="9" fill={dark} />}
        <motion.g
          initial={false}
          animate={opened ? { y: -46, x: 34, rotate: 24 } : { y: 0, x: 0, rotate: 0 }}
          transition={{ type: "spring", stiffness: 170, damping: 13 }}
          style={{ transformOrigin: "100px 78px" }}
        >
          <path
            d="M100 62C84 34 48 34 52 52c3 12 30 12 48 10Zm0 0c16-28 52-28 48-10-3 12-30 12-48 10Z"
            fill={ribbon}
            stroke={`color-mix(in srgb, ${ribbon} 75%, black)`}
            strokeWidth="2"
          />
          <rect x="24" y="62" width="152" height="28" rx="5" fill={light} />
          <rect x="88" y="62" width="24" height="28" fill={ribbon} />
          <circle cx="100" cy="61" r="8" fill={`color-mix(in srgb, ${ribbon} 85%, black)`} />
        </motion.g>
      </motion.svg>
      <span className="mt-3 block font-t-heading text-lg leading-snug font-semibold wrap-anywhere">
        {title}
      </span>
      <span className="mt-1 block text-sm text-t-muted">{opened ? "Look again" : "Tap to open"}</span>
    </button>
  );
}
