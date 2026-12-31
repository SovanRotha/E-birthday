"use client";

import { animate, motion, useMotionTemplate, useMotionValue, useReducedMotion } from "framer-motion";
import { Music2, VolumeOff } from "lucide-react";
import { useEffect, useRef } from "react";
import { ThemeStage, nameSize } from "@/features/themes/theme-stage";
import { useCelebrate } from "./confetti";
import { CoverPhoto } from "./cover-photo";
import { usePage } from "./page-context";
import { ThemeButton } from "./theme-button";

interface WelcomeScreenProps {
  opening: boolean;
  /** The visitor clicked: the page appears underneath and music may start. */
  onOpen: () => void;
  /** The opening animation finished. */
  onOpened: () => void;
}

export function WelcomeScreen({ opening, onOpen, onOpened }: WelcomeScreenProps) {
  const { page, music } = usePage();
  const celebrate = useCelebrate();
  const reducedMotion = useReducedMotion();
  const buttonRef = useRef<HTMLButtonElement>(null);

  // A growing round window in the cover reveals the page behind it.
  const radius = useMotionValue(0);
  const x = useMotionValue("50%");
  const y = useMotionValue("50%");
  const mask = useMotionTemplate`radial-gradient(circle at ${x} ${y}, transparent ${radius}vmax, #000 calc(${radius}vmax + 2px))`;

  useEffect(() => {
    if (!opening) return;
    const controls = animate(radius, 150, {
      duration: reducedMotion ? 0 : 1.3,
      ease: [0.6, 0, 0.3, 1],
      onComplete: onOpened,
    });
    return () => controls.stop();
  }, [opening, onOpened, radius, reducedMotion]);

  function open() {
    const box = buttonRef.current?.getBoundingClientRect();
    if (box) {
      const center = { x: box.left + box.width / 2, y: box.top + box.height / 2 };
      x.set(`${center.x}px`);
      y.set(`${center.y}px`);
      celebrate(center);
    }
    onOpen();
  }

  return (
    <motion.div
      className="fixed inset-0 z-30"
      style={opening ? { maskImage: mask, WebkitMaskImage: mask } : undefined}
    >
      <ThemeStage
        configuration={page.theme}
        fullScreen
        className="h-dvh"
        backdrop={page.cover_image && <CoverPhoto src={page.cover_image} />}
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          <p className="font-t-script text-[clamp(1.6rem,8cqw,3rem)] leading-tight text-t-primary">
            A surprise for
          </p>
          <h1
            className="mt-1 font-t-heading leading-[1.1] font-semibold wrap-anywhere"
            style={{ fontSize: nameSize(page.name, "5.5rem") }}
          >
            {page.name}
          </h1>
          <ThemeButton ref={buttonRef} onClick={open} disabled={opening} className="mt-8">
            Open Your Surprise
          </ThemeButton>
          {page.music && (
            <div className="mt-3">
              <button
                type="button"
                aria-pressed={music.wanted}
                onClick={() => music.setWanted(!music.wanted)}
                className="inline-flex min-h-11 items-center gap-2 px-3 font-t-body text-sm text-t-muted outline-t-primary hover:text-t-text"
              >
                {music.wanted ? (
                  <Music2 aria-hidden className="size-4" />
                ) : (
                  <VolumeOff aria-hidden className="size-4" />
                )}
                {music.wanted ? "Opens with music" : "Opens without music"}
              </button>
            </div>
          )}
        </motion.div>
      </ThemeStage>
    </motion.div>
  );
}
