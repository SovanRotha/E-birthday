"use client";

import { ExternalLink } from "lucide-react";
import { useEffect, useEffectEvent, useState } from "react";
import { cn } from "@/lib/cn";
import { videoEmbedUrl } from "@/lib/video";
import { usePage } from "../page-context";

interface VideoPlayerProps {
  /** An uploaded file, or a YouTube or Vimeo link. */
  url: string;
  title: string;
  poster?: string | null;
  /** Only after the visitor pressed play. */
  autoPlay?: boolean;
  className?: string;
}

/** Plays a video. The page's music waits until the player is gone. */
export function VideoPlayer({ url, title, poster, autoPlay = false, className }: VideoPlayerProps) {
  const { music } = usePage();
  const [failed, setFailed] = useState(false);
  const embed = videoEmbedUrl(url);
  const hold = useEffectEvent(() => music.hold());
  const release = useEffectEvent(() => music.release());

  useEffect(() => {
    hold();
    return () => release();
  }, []);

  if (embed) {
    return (
      <iframe
        src={autoPlay ? `${embed}&autoplay=1` : embed}
        title={title}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        referrerPolicy="strict-origin-when-cross-origin"
        className={cn("aspect-video w-full rounded-lg bg-black", className)}
      />
    );
  }

  if (failed) {
    return (
      <div
        role="alert"
        className={cn("grid aspect-video place-items-center rounded-lg bg-black p-6 text-white", className)}
      >
        <p className="text-center">
          This browser can&apos;t play the video.{" "}
          <a href={url} target="_blank" rel="noopener" className="underline underline-offset-4">
            Open the file
            <ExternalLink aria-hidden className="ml-1 inline size-4" />
          </a>
        </p>
      </div>
    );
  }

  return (
    <video
      src={url}
      poster={poster ?? undefined}
      aria-label={title}
      controls
      playsInline
      autoPlay={autoPlay}
      onError={() => setFailed(true)}
      className={cn("max-h-[70dvh] w-full rounded-lg bg-black", className)}
    />
  );
}
