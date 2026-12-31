import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export function Panel({ className, ...props }: ComponentProps<"section">) {
  return (
    <section
      className={cn("rounded-panel border border-line bg-dusk p-6 shadow-panel sm:p-8", className)}
      {...props}
    />
  );
}
