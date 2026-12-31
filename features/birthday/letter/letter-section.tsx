"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Ornament } from "@/components/effects/decorations";
import type { PageContent } from "@/types/website";
import { defaultText } from "../defaults";
import { usePage } from "../page-context";
import { Section } from "../section";
import { ThemeButton } from "../theme-button";
import { LetterPaper, paperLooks } from "./letter-paper";

type Stage = "sealed" | "opening" | "open";

interface LetterSectionProps {
  title: string | null;
  content: PageContent["letter"];
}

export function LetterSection({ title, content }: LetterSectionProps) {
  const { page, editing } = usePage();
  const { name } = page;
  // Its writer sees the words, not the envelope.
  const isWriting = editing === "letter";
  const reducedMotion = useReducedMotion();
  const [stage, setStage] = useState<Stage>("sealed");
  const letterRef = useRef<HTMLDivElement>(null);

  // The button that opened the letter is gone, so move keyboard focus to the letter.
  useEffect(() => {
    if (stage === "open") letterRef.current?.focus({ preventScroll: true });
  }, [stage]);

  return (
    <Section title={title ?? defaultText.sectionTitles.letter}>
      {stage === "open" || isWriting ? (
        <motion.div
          ref={letterRef}
          tabIndex={-1}
          initial={{ opacity: 0.4, y: 40, scale: 0.86 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mx-auto max-w-2xl outline-none"
        >
          <LetterPaper letter={content} name={name} />
          {!isWriting && (
            <div className="mt-8 text-center">
              <ThemeButton quiet onClick={() => setStage("sealed")}>
                Fold it away
              </ThemeButton>
            </div>
          )}
        </motion.div>
      ) : (
        <Envelope
          recipient={name}
          paper={content.style}
          opening={stage === "opening"}
          onOpen={() => setStage(reducedMotion ? "open" : "opening")}
          onOpened={() => setStage("open")}
        />
      )}
    </Section>
  );
}

interface EnvelopeProps {
  recipient: string;
  paper: PageContent["letter"]["style"];
  opening: boolean;
  onOpen: () => void;
  onOpened: () => void;
}

/** The flap turns back, then the letter slides out. */
function Envelope({ recipient, paper, opening, onOpen, onOpened }: EnvelopeProps) {
  const { decoration } = usePage().page.theme;
  const body = "color-mix(in srgb, var(--t-primary) 30%, #fff6ee)";
  const fold = "color-mix(in srgb, var(--t-primary) 42%, #fff6ee)";

  return (
    <button
      type="button"
      onClick={onOpen}
      disabled={opening}
      aria-label={`Open the letter for ${recipient}`}
      className="group mx-auto mt-24 block w-full max-w-md outline-offset-8 outline-t-primary perspective-[1200px]"
    >
      <span className="relative isolate block aspect-[8/5] transition-transform duration-300 group-enabled:group-hover:-translate-y-1.5">
        <span className="absolute inset-0 rounded-md shadow-2xl" style={{ background: fold }} />

        <motion.span
          className={`absolute inset-x-[5%] top-[6%] h-[88%] ${paperLooks[paper].className}`}
          style={{ ...paperLooks[paper].style, borderWidth: paper === "airmail" ? 8 : undefined }}
          animate={{ y: opening ? "-62%" : "0%" }}
          transition={{ delay: 0.5, duration: 0.65, ease: "easeInOut" }}
          onAnimationComplete={() => opening && onOpened()}
        />

        {/* pocket */}
        <span
          className="absolute inset-0 rounded-md"
          style={{ background: body, clipPath: "polygon(0 0, 50% 56%, 100% 0, 100% 100%, 0 100%)" }}
        />
        <span
          className="absolute inset-0 rounded-md opacity-60"
          style={{ background: fold, clipPath: "polygon(0 100%, 50% 50%, 100% 100%)" }}
        />
        <span className="absolute inset-x-6 bottom-[7%] truncate text-center font-t-script text-2xl text-[#4a2b33]">
          For {recipient}
        </span>

        <motion.span
          className="absolute inset-0 origin-top"
          initial={false}
          animate={{ rotateX: opening ? 180 : 0, zIndex: opening ? -1 : 1 }}
          transition={{ duration: 0.5, ease: "easeInOut", zIndex: { delay: 0.25, duration: 0 } }}
          style={{ zIndex: 1 }}
        >
          <span
            className="absolute inset-0"
            style={{
              background: "color-mix(in srgb, var(--t-primary) 56%, #fff6ee)",
              clipPath: "polygon(0 0, 100% 0, 50% 60%)",
            }}
          />
          {!opening && (
            <span className="absolute top-[58%] left-1/2 grid size-16 -translate-1/2 place-items-center rounded-full bg-t-primary text-t-on-primary shadow-lg">
              <Ornament kind={decoration} className="size-7" />
            </span>
          )}
        </motion.span>
      </span>
      <span className="mt-6 block text-t-muted">Tap the envelope to open it</span>
    </button>
  );
}
