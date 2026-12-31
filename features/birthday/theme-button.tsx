"use client";

import type { ComponentProps } from "react";
import { themeButtonStyle } from "@/features/themes/theme-style";
import { cn } from "@/lib/cn";
import { usePage } from "./page-context";

interface ThemeButtonProps extends ComponentProps<"button"> {
  /** For the less important of two buttons. */
  quiet?: boolean;
}

export function ThemeButton({ quiet = false, className, style, ...props }: ThemeButtonProps) {
  const { theme } = usePage().page;

  return (
    <button
      type="button"
      className={cn(
        "inline-flex min-h-12 touch-manipulation items-center justify-center gap-2 px-6 font-t-body font-semibold outline-t-primary transition-transform select-none hover:scale-[1.03] active:scale-[0.98]",
        className,
      )}
      style={{
        ...themeButtonStyle(theme),
        ...(quiet && { background: "transparent", color: "var(--t-text)", borderColor: "var(--t-border)" }),
        ...style,
      }}
      {...props}
    />
  );
}
