import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const tones = {
  plain: "border-outline text-muted",
  gold: "border-gold/60 text-gold",
  danger: "border-danger/60 text-danger",
};

export function Badge({ tone = "plain", children }: { tone?: keyof typeof tones; children: ReactNode }) {
  return (
    <span className={cn("inline-flex rounded-full border px-2.5 py-0.5 text-xs font-medium", tones[tone])}>
      {children}
    </span>
  );
}
