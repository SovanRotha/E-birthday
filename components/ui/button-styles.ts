import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "ghost";

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold whitespace-nowrap transition duration-200 disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-linear-to-r from-blush to-gold text-ink shadow-[0_8px_30px_-10px] shadow-blush/60 hover:brightness-110 active:brightness-95",
  secondary: "border border-outline text-white hover:border-blush hover:text-blush",
  ghost: "px-3 text-muted hover:text-white",
};

/** Shared by <Button> and by links that should look like one. */
export function buttonStyles(variant: ButtonVariant = "primary", className?: string): string {
  return cn(base, variants[variant], className);
}
