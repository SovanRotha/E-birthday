"use client";

import { useInView } from "framer-motion";
import { Play } from "lucide-react";
import { useRef, useState } from "react";
import { RemoteImage } from "@/components/ui/remote-image";
import { cn } from "@/lib/cn";
import type { PageContent, Video } from "@/types/website";
import { defaultText } from "../defaults";
import { Section } from "../section";
import { VideoDialog } from "./video-dialog";

interface VideosSectionProps {
  title: string | null;
  content: PageContent["videos"];
}

/** Pictures of the videos. Pressing one plays it in front of the page. */
export function VideosSection({ title, content: { videos } }: VideosSectionProps) {
  const [playing, setPlaying] = useState<Video | null>(null);
  const single = videos.length === 1;

  return (
    <Section title={title ?? defaultText.sectionTitles.videos}>
      <ul className={cn("grid gap-8", single ? "mx-auto max-w-3xl" : "sm:grid-cols-2")}>
        {videos.map((video, index) => (
          <li key={video.id}>
            <button
              type="button"
              aria-label={`Play ${video.title ?? `video ${index + 1}`}`}
              onClick={() => setPlaying(video)}
              className="group relative block aspect-video w-full overflow-hidden rounded-theme bg-black shadow-panel outline-t-primary"
            >
              <Thumbnail video={video} sizes={single ? "(min-width: 768px) 48rem, 100vw" : undefined} />
              <span
                aria-hidden
                className="absolute inset-0 bg-black/20 transition-colors group-hover:bg-black/5"
              />
              <span
                aria-hidden
                className="absolute top-1/2 left-1/2 grid size-16 -translate-1/2 place-items-center rounded-full bg-t-primary text-t-on-primary shadow-lg transition-transform group-hover:scale-110 sm:size-20"
              >
                <Play fill="currentColor" className="ml-1 size-7 sm:size-8" />
              </span>
            </button>
            {video.title && (
              <h3 className="mt-4 font-t-heading text-xl leading-snug font-semibold wrap-anywhere">
                {video.title}
              </h3>
            )}
            {video.description && (
              <p className="mt-1.5 line-clamp-3 leading-relaxed wrap-anywhere text-t-muted">
                {video.description}
              </p>
            )}
          </li>
        ))}
      </ul>
      {playing && (
        <VideoDialog
          url={playing.url}
          title={playing.title ?? "Video"}
          description={playing.description}
          poster={playing.thumbnail_url}
          onClose={() => setPlaying(null)}
        />
      )}
    </Section>
  );
}

function Thumbnail({ video, sizes = "(min-width: 640px) 30rem, 100vw" }: { video: Video; sizes?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const near = useInView(ref, { once: true, margin: "300px" });

  if (video.thumbnail_url) {
    return <RemoteImage src={video.thumbnail_url} alt="" fill sizes={sizes} className="object-cover" />;
  }

  // Without a picture, the browser shows an early moment of the file itself.
  return (
    <span ref={ref} aria-hidden className="absolute inset-0">
      {near && (
        <video
          src={`${video.url}#t=0.5`}
          preload="metadata"
          muted
          playsInline
          tabIndex={-1}
          className="size-full object-cover"
        />
      )}
    </span>
  );
}
