"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { useState } from "react";
import { Ornament } from "@/components/effects/decorations";
import { RemoteImage } from "@/components/ui/remote-image";
import { cn } from "@/lib/cn";
import { formatDay } from "@/lib/format-day";
import type { Memory, PageContent } from "@/types/website";
import { defaultText } from "./defaults";
import { PhotoViewer } from "./gallery/photo-viewer";
import { usePage } from "./page-context";
import { Section } from "./section";
import { ThemeButton } from "./theme-button";
import { VideoDialog } from "./videos/video-dialog";

interface TimelineSectionProps {
  title: string | null;
  content: PageContent["timeline"];
}

/** Memories along a line: one column on phones, alternating sides on wide screens. */
export function TimelineSection({ title, content }: TimelineSectionProps) {
  const { decoration } = usePage().page.theme;
  const [open, setOpen] = useState<number | null>(null);
  const [playing, setPlaying] = useState<Memory | null>(null);
  const photos = content.memories.flatMap(({ id, title, image_url }) =>
    image_url ? [{ id, url: image_url, caption: title, width: null, height: null, is_featured: false }] : [],
  );

  return (
    <Section title={title ?? defaultText.sectionTitles.timeline}>
      <ol className="relative space-y-12 sm:space-y-4">
        <span
          aria-hidden
          className="absolute inset-y-2 left-[1.1875rem] w-0.5 bg-linear-to-b from-transparent via-t-primary/60 to-transparent sm:left-1/2 sm:-translate-x-1/2"
        />
        {content.memories.map((memory, index) => {
          const right = index % 2 === 1;

          return (
            <li key={memory.id} className="relative pl-14 sm:grid sm:grid-cols-2 sm:gap-24 sm:pl-0">
              <span
                aria-hidden
                className="absolute top-1 left-0 grid size-10 place-items-center rounded-full border-2 border-t-primary bg-t-surface text-t-primary sm:left-1/2 sm:-translate-x-1/2"
              >
                <Ornament kind={decoration} className="size-4" />
              </span>
              <motion.article
                initial={{ opacity: 0, x: right ? 40 : -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className={cn(right && "sm:col-start-2")}
              >
                <div className="overflow-hidden rounded-theme border border-t-border bg-t-surface shadow-panel">
                  {memory.image_url && (
                    <button
                      type="button"
                      aria-label={`Open the photo of ${memory.title}`}
                      onClick={() => setOpen(photos.findIndex(({ id }) => id === memory.id))}
                      className="group relative block aspect-[4/3] w-full overflow-hidden -outline-offset-4 outline-t-primary"
                    >
                      <RemoteImage
                        src={memory.image_url}
                        alt=""
                        fill
                        sizes="(min-width: 640px) 28rem, 90vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </button>
                  )}
                  <div className="p-6">
                    {memory.event_date && (
                      <time dateTime={memory.event_date} className="font-t-script text-2xl text-t-primary">
                        {formatDay(memory.event_date)}
                      </time>
                    )}
                    <h3 className="mt-1 font-t-heading text-2xl leading-snug font-semibold wrap-anywhere">
                      {memory.title}
                    </h3>
                    {memory.description && (
                      <p className="mt-3 leading-relaxed wrap-anywhere whitespace-pre-line text-t-muted">
                        {memory.description}
                      </p>
                    )}
                    {memory.video_url && (
                      <ThemeButton
                        quiet
                        aria-label={`Watch the video of ${memory.title}`}
                        onClick={() => setPlaying(memory)}
                        className="mt-5"
                      >
                        <Play aria-hidden fill="currentColor" className="size-4" />
                        Watch the video
                      </ThemeButton>
                    )}
                  </div>
                </div>
              </motion.article>
            </li>
          );
        })}
      </ol>
      {open !== null && (
        <PhotoViewer photos={photos} index={open} onChange={setOpen} onClose={() => setOpen(null)} />
      )}
      {playing?.video_url && (
        <VideoDialog url={playing.video_url} title={playing.title} onClose={() => setPlaying(null)} />
      )}
    </Section>
  );
}
