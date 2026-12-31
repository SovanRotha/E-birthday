"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { cn } from "@/lib/cn";
import type { Theme } from "@/types/theme";
import { ThemeStage, nameSize } from "./theme-stage";
import { themeButtonStyle } from "./theme-style";

interface ThemeCardProps {
  theme: Theme;
  /** Who the sample greeting is for. */
  name: string;
  className?: string;
}

/** A small working birthday card in the given theme: closed first, then opened. */
export function ThemeCard({ theme, name, className }: ThemeCardProps) {
  const [opened, setOpened] = useState(false);

  return (
    <ThemeStage
      configuration={theme.configuration}
      className={cn("aspect-[4/5] w-full rounded-panel", className)}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={opened ? "opened" : "closed"}
          initial={{ opacity: 0, y: 14, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.28, ease: "easeOut" }}
        >
          <p className="font-t-script text-[clamp(1.4rem,8cqw,2.4rem)] leading-tight text-t-primary">
            {opened ? "Happy Birthday" : "A surprise for"}
          </p>
          <p
            className="mt-1 font-t-heading leading-[1.1] font-semibold wrap-anywhere"
            style={{ fontSize: nameSize(name) }}
          >
            {name}
          </p>
          {opened && (
            <p className="mt-3 font-t-body text-[clamp(0.85rem,4cqw,1.05rem)] leading-relaxed text-t-muted">
              Today is all about celebrating you.
            </p>
          )}
          <button
            type="button"
            onClick={() => setOpened((value) => !value)}
            className="mt-5 min-h-11 px-5 font-t-body text-sm font-semibold outline-t-primary transition-transform hover:scale-[1.04] active:scale-100"
            style={themeButtonStyle(theme.configuration)}
          >
            {opened ? "Close the card" : "Open your surprise"}
          </button>
        </motion.div>
      </AnimatePresence>
    </ThemeStage>
  );
}
