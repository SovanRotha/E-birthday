import { X } from "lucide-react";
import { Modal } from "@/components/ui/modal";
import { VideoPlayer } from "./video-player";

interface VideoDialogProps {
  url: string;
  title: string;
  description?: string | null;
  poster?: string | null;
  onClose: () => void;
}

/** A video in front of the page. */
export function VideoDialog({ url, title, description, poster, onClose }: VideoDialogProps) {
  return (
    <Modal
      onClose={onClose}
      aria-label={title}
      className="max-h-[96dvh] w-[min(64rem,calc(100vw-1.5rem))] max-w-none overflow-y-auto rounded-theme border border-t-border bg-t-surface text-t-text"
    >
      <div className="p-3 sm:p-5">
        <div className="mb-2 flex items-center justify-between gap-4">
          <h3 className="pl-1 font-t-heading text-xl leading-tight font-semibold wrap-anywhere sm:text-2xl">
            {title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid size-11 shrink-0 place-items-center rounded-full text-t-muted outline-t-primary hover:text-t-text"
          >
            <X aria-hidden className="size-5" />
          </button>
        </div>
        <VideoPlayer url={url} title={title} poster={poster} autoPlay />
        {description && (
          <p className="mt-4 px-1 pb-1 leading-relaxed wrap-anywhere whitespace-pre-line">{description}</p>
        )}
      </div>
    </Modal>
  );
}
