"use client";

import { useId } from "react";
import { cn } from "@/lib/cn";
import type { Theme } from "@/types/theme";

interface ThemePickerProps {
  themes: Theme[];
  selected: Theme;
  onSelect: (theme: Theme) => void;
  className?: string;
}

/** Color swatches for choosing a theme. */
export function ThemePicker({ themes, selected, onSelect, className }: ThemePickerProps) {
  const group = useId();

  return (
    <fieldset className={className}>
      <legend className="mb-1 text-sm">
        <span className="text-muted">Theme: </span>
        {selected.name}
      </legend>
      <div className="-mx-1.5 grid grid-cols-5 sm:grid-cols-10">
        {themes.map((theme) => {
          const { palette } = theme.configuration;
          const checked = theme.id === selected.id;
          return (
            <label
              key={theme.id}
              title={theme.name}
              className="grid min-h-11 cursor-pointer place-items-center"
            >
              <input
                type="radio"
                name={group}
                value={theme.id}
                checked={checked}
                onChange={() => onSelect(theme)}
                aria-label={theme.name}
                className="peer sr-only"
              />
              <span
                className={cn(
                  "size-8 rounded-full border-2 transition-transform peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-blush",
                  checked ? "scale-110 border-white" : "border-outline hover:scale-110",
                )}
                style={{
                  background: `linear-gradient(135deg, ${palette.background} 50%, ${palette.primary} 50%)`,
                }}
              />
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
