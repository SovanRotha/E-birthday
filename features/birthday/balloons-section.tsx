"use client";

import { AnimatePresence, motion } from "framer-motion";
import { type MouseEvent, useState } from "react";
import type { PageContent } from "@/types/website";
import { useCelebrate } from "./confetti";
import { defaultText } from "./defaults";
import { Section } from "./section";
import { ThemeButton } from "./theme-button";

interface BalloonsSectionProps {
  title: string | null;
  content: PageContent["balloons"];
}

/** Every balloon hides one word. Popping them all spells out the message. */
export function BalloonsSection({ title, content }: BalloonsSectionProps) {
  const celebrate = useCelebrate();
  const message = content.message ?? defaultText.balloonMessage;
  const words = message.trim().split(/\s+/);
  const [popped, setPopped] = useState<number[]>([]);
  const finished = popped.length === words.length;

  function pop(index: number, event: MouseEvent<HTMLButtonElement>) {
    if (popped.includes(index)) return;
    const box = event.currentTarget.getBoundingClientRect();
    celebrate({ x: box.left + box.width / 2, y: box.top + box.height / 3 });
    setPopped([...popped, index]);
    if (popped.length + 1 === words.length) celebrate();
  }

  return (
    <Section title={title ?? defaultText.sectionTitles.balloons} intro="There's a word inside each one.">
      <div className="mx-auto flex max-w-3xl flex-wrap justify-center gap-x-2 gap-y-4 sm:gap-x-6">
        {words.map((word, index) => (
          <button
            key={index}
            type="button"
            aria-label={popped.includes(index) ? word : `Pop balloon ${index + 1} of ${words.length}`}
            aria-disabled={popped.includes(index)}
            onClick={(event) => pop(index, event)}
            className="relative grid h-48 w-32 touch-manipulation place-items-center rounded-3xl outline-t-primary aria-disabled:cursor-default"
          >
            <AnimatePresence initial={false}>
              {popped.includes(index) ? (
                <motion.span
                  key="word"
                  initial={{ scale: 0.3, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 14 }}
                  className="col-start-1 row-start-1 max-w-full px-1 font-t-script text-5xl leading-tight wrap-anywhere text-t-primary"
                >
                  {word}
                </motion.span>
              ) : (
                <motion.span
                  key="balloon"
                  exit={{ scale: 1.35, opacity: 0 }}
                  transition={{ duration: 0.12 }}
                  className="col-start-1 row-start-1"
                >
                  <BalloonArt index={index} />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        ))}
      </div>
      <div className="mt-8 grid min-h-12 place-items-center">
        {finished && <ThemeButton onClick={() => setPopped([])}>Blow them up again</ThemeButton>}
      </div>
      <p aria-live="polite" className="sr-only">
        {finished && message}
      </p>
    </Section>
  );
}

function BalloonArt({ index }: { index: number }) {
  const color = index % 2 === 0 ? "var(--t-primary)" : "var(--t-secondary)";

  return (
    <svg
      aria-hidden
      viewBox="0 0 100 160"
      className="h-44 transition-transform duration-200 hover:scale-105"
      style={{ animation: `decor-rise ${4 + (index % 3) * 0.7}s ease-in-out ${index * -0.9}s infinite` }}
    >
      <path
        d="M50 108c10 14-10 24 0 50"
        fill="none"
        stroke="var(--t-muted)"
        strokeWidth="1.500"
        strokeLinecap="round"
      />
      <path d="M50 4c25 0 41 19 41 43 0 28-24 54-41 54S9 75 9 47C9 23 25 4 50 4Z" fill={color} />
      <path d="M44 100h12l4 10H40Z" fill={`color-mix(in srgb, ${color} 80%, black)`} />
      <path d="M50 4c25 0 41 19 41 43 0 28-24 54-41 54 22-22 27-66 0-97Z" fill="#000" opacity=".1" />
      <ellipse cx="32" cy="32" rx="8" ry="14" transform="rotate(28 32 32)" fill="#fff" opacity=".5" />
    </svg>
  );
}
