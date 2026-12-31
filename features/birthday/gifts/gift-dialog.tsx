"use client";

import { ExternalLink, X } from "lucide-react";
import { Modal } from "@/components/ui/modal";
import { RemoteImage } from "@/components/ui/remote-image";
import { themeButtonStyle } from "@/features/themes/theme-style";
import type { Gift } from "@/types/website";
import { usePage } from "../page-context";
import { VideoPlayer } from "../videos/video-player";

export function GiftDialog({ gift, onClose }: { gift: Gift; onClose: () => void }) {
  return (
    <Modal
      onClose={onClose}
      aria-labelledby="gift-title"
      className="max-h-[90dvh] w-[min(36rem,calc(100vw-2rem))] overflow-y-auto rounded-theme border border-t-border bg-t-surface text-t-text"
    >
      <div className="p-6 sm:p-9">
        <div className="flex items-start justify-between gap-4">
          <h3
            id="gift-title"
            className="pt-2 font-t-heading text-3xl leading-tight font-semibold wrap-anywhere"
          >
            {gift.title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="-mt-1 -mr-2 grid size-11 shrink-0 place-items-center rounded-full text-t-muted outline-t-primary hover:text-t-text"
          >
            <X aria-hidden className="size-5" />
          </button>
        </div>
        <GiftContents gift={gift} />
        {gift.description && (
          <p className="mt-5 text-lg leading-relaxed wrap-anywhere whitespace-pre-line">{gift.description}</p>
        )}
      </div>
    </Modal>
  );
}

function GiftContents({ gift }: { gift: Gift }) {
  const { theme } = usePage().page;
  if (!gift.media_url) return null;

  switch (gift.gift_type) {
    case "image":
      return (
        // The real proportions take over from these once the photo has loaded.
        <RemoteImage
          src={gift.media_url}
          alt={gift.title}
          width={1200}
          height={900}
          sizes="36rem"
          className="mt-5 h-auto max-h-[60dvh] w-full object-contain"
        />
      );
    case "video":
      return <VideoPlayer url={gift.media_url} title={gift.title} className="mt-5" />;
    case "link":
      return (
        <a
          href={gift.media_url}
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="mt-6 inline-flex min-h-12 max-w-full items-center gap-2 px-6 font-semibold outline-t-primary"
          style={themeButtonStyle(theme)}
        >
          <span className="truncate">Open {new URL(gift.media_url).hostname.replace(/^www\./, "")}</span>
          <ExternalLink aria-hidden className="size-4 shrink-0" />
        </a>
      );
    default:
      return null;
  }
}
