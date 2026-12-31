"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { backgroundStyle } from "@/features/themes/theme-style";
import { cn } from "@/lib/cn";
import { themeFont } from "@/lib/theme-fonts";
import type { Theme } from "@/types/theme";
import { useEditor } from "../editor-context";
import { editLook } from "../edits";
import { Pane } from "../pane";

/** Ready-made looks. Asks first when a new one would replace the owner's own changes. */
export function ThemesTool() {
  const { theme: current, themes, website, edit } = useEditor();
  const [asking, setAsking] = useState<Theme | null>(null);
  const customized = Object.keys(website.design).length > 0;
  // A retired theme stays available to the websites already using it.
  const options = themes.some(({ id }) => id === current.id) ? themes : [current, ...themes];

  function choose(theme: Theme) {
    if (customized) setAsking(theme);
    else if (theme.id !== current.id) edit(editLook(theme));
  }

  return (
    <Pane title="Themes" text="Sets the colors, lettering, shapes and decorations of every section.">
      <ul className="grid gap-3 @md:grid-cols-2">
        {options.map((theme) => {
          const { palette, typography } = theme.configuration;
          const chosen = theme.id === current.id;
          return (
            <li key={theme.id}>
              <button
                type="button"
                aria-pressed={chosen}
                onClick={() => choose(theme)}
                style={{
                  ...backgroundStyle(theme.configuration),
                  fontFamily: themeFont(typography.heading),
                }}
                className={cn(
                  "flex min-h-18 w-full items-center justify-between gap-3 rounded-xl px-4 text-left text-lg leading-tight font-semibold outline-2 outline-offset-2 transition-[outline-color] focus-visible:outline-white",
                  chosen ? "outline-blush" : "outline-transparent hover:outline-outline",
                )}
              >
                {theme.name}
                <span aria-hidden className="flex shrink-0 -space-x-1.5">
                  {[palette.primary, palette.secondary].map((color, index) => (
                    <span key={index} className="size-5 rounded-full" style={{ background: color }} />
                  ))}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      {customized && (
        <Button variant="secondary" onClick={() => setAsking(current)}>
          Undo my changes to {current.name}
        </Button>
      )}

      {asking && (
        <Modal
          onClose={() => setAsking(null)}
          aria-label={`Use ${asking.name}?`}
          className="w-[min(26rem,calc(100vw-2rem))] rounded-panel border border-line bg-dusk p-6 text-white sm:p-8"
        >
          <h2 className="text-2xl leading-tight">Use {asking.name}?</h2>
          <p className="mt-3 mb-7 text-muted">
            Your own colors, fonts, background and other style changes are replaced. Your words and photos
            stay.
          </p>
          <div className="flex flex-wrap justify-end gap-3">
            <Button variant="secondary" onClick={() => setAsking(null)}>
              Keep my changes
            </Button>
            <Button
              onClick={() => {
                edit(editLook(asking));
                setAsking(null);
              }}
            >
              Use {asking.name}
            </Button>
          </div>
        </Modal>
      )}
    </Pane>
  );
}
