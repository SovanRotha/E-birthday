"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useId, useState } from "react";
import { ThemeCard } from "@/features/themes/theme-card";
import { ThemePicker } from "@/features/themes/theme-picker";
import type { Theme } from "@/types/theme";

/** Try a name in every theme. The first theme is the platform default. */
export function CardStudio({ themes }: { themes: Theme[] }) {
  const nameId = useId();
  const [name, setName] = useState("Sarah");
  const [selectedId, setSelectedId] = useState(themes[0].id);
  const theme = themes.find(({ id }) => id === selectedId) ?? themes[0];

  return (
    <div className="mx-auto w-full max-w-md">
      <div className="relative">
        <div
          aria-hidden
          className="absolute -inset-6 rounded-full opacity-30 blur-3xl transition-colors duration-700"
          style={{ backgroundColor: theme.configuration.palette.primary }}
        />
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={theme.id}
            initial={{ opacity: 0, rotateY: -35 }}
            animate={{ opacity: 1, rotateY: 0 }}
            exit={{ opacity: 0, rotateY: 35 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            style={{ transformPerspective: 1100 }}
          >
            <ThemeCard theme={theme} name={name.trim() || "Someone special"} className="shadow-panel" />
          </motion.div>
        </AnimatePresence>
      </div>

      <ThemePicker
        themes={themes}
        selected={theme}
        onSelect={({ id }) => setSelectedId(id)}
        className="mt-6"
      />

      <div className="mt-4">
        <label htmlFor={nameId} className="mb-2 block text-sm text-muted">
          Who is it for?
        </label>
        <input
          id={nameId}
          value={name}
          maxLength={24}
          autoComplete="off"
          onChange={(event) => setName(event.target.value)}
          className="h-12 w-full rounded-xl border border-outline bg-dusk px-4 text-base focus:border-blush focus:ring-2 focus:ring-blush/40 focus:outline-none"
        />
      </div>
    </div>
  );
}
