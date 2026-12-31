"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { Ornament } from "@/components/effects/decorations";
import { cn } from "@/lib/cn";
import { usePage } from "./page-context";
import { pageLayouts } from "./page-layout";

interface SectionProps {
  title: string;
  /** Extra line under the title, such as how to interact. */
  intro?: ReactNode;
  children: ReactNode;
}

export function Section({ title, intro, children }: SectionProps) {
  const { theme } = usePage().page;
  const centered = pageLayouts[theme.layout].align === "center";

  return (
    <motion.section
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-24"
    >
      <header className={cn("mb-10 sm:mb-14", centered ? "text-center" : "border-t-2 border-t-primary pt-6")}>
        {centered && (
          <div aria-hidden className="mb-5 flex items-center justify-center gap-4 text-t-secondary">
            <span className="h-px w-14 bg-linear-to-r from-transparent to-current sm:w-24" />
            <Ornament kind={theme.decoration} className="size-6" />
            <span className="h-px w-14 bg-linear-to-l from-transparent to-current sm:w-24" />
          </div>
        )}
        <h2 className="font-t-heading text-[clamp(1.9rem,6vw,3.25rem)] leading-tight font-semibold wrap-anywhere">
          {title}
        </h2>
        {intro && <p className="mt-3 text-t-muted">{intro}</p>}
      </header>
      {children}
    </motion.section>
  );
}
