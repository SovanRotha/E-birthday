"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Decorations } from "@/components/effects/decorations";
import { RemoteImage } from "@/components/ui/remote-image";
import { cn } from "@/lib/cn";
import { CoverPhoto } from "./cover-photo";
import { defaultText } from "./defaults";
import { usePage } from "./page-context";
import { pageLayouts } from "./page-layout";

const rise = {
  hidden: { opacity: 0, y: 30 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
};

export function HeroSection() {
  const { page } = usePage();
  const { theme, birthday } = page;
  const layout = pageLayouts[theme.layout];
  const centered = layout.align === "center";
  const date = new Date(Date.UTC(2024, birthday.month - 1, birthday.day)).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    timeZone: "UTC",
  });

  return (
    <section className="relative isolate overflow-hidden">
      {page.cover_image && (
        // Melts into the page instead of ending in a hard edge.
        <CoverPhoto src={page.cover_image} className="mask-b-from-65%" />
      )}
      <Decorations
        kind={theme.decoration}
        animation={theme.animation}
        palette={theme.palette}
        scale={1.5}
        clearOnPhones
        clearLeft={!centered}
      />
      <motion.div
        initial="hidden"
        animate="shown"
        transition={{ delayChildren: 0.5, staggerChildren: 0.18 }}
        className={cn(
          "relative mx-auto flex min-h-dvh max-w-6xl flex-col justify-center gap-12 px-8 py-20 sm:px-14",
          centered
            ? "items-center text-center"
            : "lg:flex-row-reverse lg:items-center lg:justify-between lg:gap-20",
        )}
      >
        {page.profile_image && (
          <motion.div
            variants={rise}
            className={cn("shrink-0", centered ? "w-[min(62vw,19rem)]" : "w-[min(74vw,24rem)]")}
          >
            <div className={cn("relative w-full overflow-hidden", layout.photo)}>
              <RemoteImage
                src={page.profile_image}
                alt={page.name}
                fill
                preload
                sizes="(min-width: 640px) 24rem, 74vw"
                className="object-cover"
              />
            </div>
          </motion.div>
        )}

        <div className={cn("max-w-3xl", centered && "mx-auto")}>
          <motion.h1
            variants={rise}
            id="birthday-greeting"
            tabIndex={-1}
            className="font-t-heading text-[clamp(2.4rem,9vw,5.5rem)] leading-[1.05] font-semibold wrap-anywhere whitespace-pre-line outline-none"
          >
            {page.greeting_title ?? defaultText.greetingTitle(page.name).replace(", ", ",\n")}
          </motion.h1>
          <motion.p
            variants={rise}
            className="mt-5 font-t-script text-[clamp(1.6rem,5vw,2.5rem)] leading-tight text-t-primary"
          >
            {page.age === null ? date : `Turning ${page.age} on ${date}`}
          </motion.p>
          <motion.p
            variants={rise}
            className={cn(
              "mt-6 max-w-[54ch] text-lg leading-relaxed whitespace-pre-line",
              page.cover_image ? "text-t-text" : "text-t-muted",
              centered && "mx-auto",
            )}
          >
            {page.greeting_message ?? defaultText.greetingMessage}
          </motion.p>
        </div>
      </motion.div>
      {page.sections.length > 0 && (
        <ChevronDown
          aria-hidden
          className="absolute bottom-5 left-1/2 size-7 -translate-x-1/2 animate-bounce text-t-primary"
        />
      )}
    </section>
  );
}
