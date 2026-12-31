"use client";

import { ArrowLeft, ArrowRight, Images, Star, Trash2 } from "lucide-react";
import { useState } from "react";
import { usePlatform } from "@/components/layout/platform-provider";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { DropArea } from "@/components/ui/drop-area";
import { FileButton } from "@/components/ui/file-button";
import { Notice } from "@/components/ui/notice";
import { RemoteImage } from "@/components/ui/remote-image";
import { ApiError } from "@/lib/api/error";
import { cn } from "@/lib/cn";
import { swapped } from "@/lib/swapped";
import { acceptedTypes, uploadHint } from "@/lib/upload-types";
import { websiteService } from "@/services/website-service";
import type { Photo } from "@/types/website";
import { useEditor } from "../editor-context";
import { captionKey, editCaption } from "../edits";
import { typedOrNull } from "../schemas";

/** The gallery's photos: upload, describe, feature, order and delete. */
export function PhotoLibrary() {
  const { website, change } = useEditor();
  const { photos } = website;

  function move(index: number, step: 1 | -1) {
    const ids = swapped(photos, index, index + step).map(({ id }) => id);
    return change(() => websiteService.orderPhotos(website.id, ids), "Order saved.");
  }

  return (
    <div className="space-y-6">
      <PhotoUploader />
      {photos.length > 0 && (
        <ul className="grid gap-4 @md:grid-cols-2">
          {photos.map((photo, index) => (
            <PhotoCard
              key={photo.id}
              photo={photo}
              number={index + 1}
              onEarlier={index > 0 ? () => move(index, -1) : undefined}
              onLater={index < photos.length - 1 ? () => move(index, 1) : undefined}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

function PhotoUploader() {
  const platform = usePlatform();
  const { website, refresh, notify } = useEditor();
  const [progress, setProgress] = useState<{ current: number; total: number } | null>(null);
  const [problems, setProblems] = useState<string[]>([]);

  async function upload(files: File[]) {
    setProblems([]);
    const failed: string[] = [];

    for (const [index, file] of files.entries()) {
      setProgress({ current: index + 1, total: files.length });
      try {
        await websiteService.uploadImage(website.id, file, "gallery");
      } catch (error) {
        if (!(error instanceof ApiError)) throw error;
        failed.push(`${file.name}: ${error.fields.file ?? error.message}`);
        // Problems with the service itself would repeat for every file.
        if (error.status !== 422) break;
      }
    }

    setProgress(null);
    setProblems(failed);
    await refresh();
    if (failed.length === 0) notify(files.length === 1 ? "Photo added." : `${files.length} photos added.`);
  }

  return (
    <div className="space-y-4">
      <DropArea
        disabled={progress !== null}
        onFiles={upload}
        className="grid justify-items-center gap-4 px-4 py-7 text-center"
      >
        <Images aria-hidden className="size-9 text-blush" />
        <p>
          <span className="pointer-coarse:hidden">Drop photos here, or choose them. </span>
          <span className="block text-sm text-muted">{uploadHint(platform, "image")} each.</span>
        </p>
        <FileButton
          accept={acceptedTypes(platform, "image")}
          multiple
          variant="primary"
          pending={progress !== null}
          onFiles={upload}
        >
          {progress ? `Uploading ${progress.current} of ${progress.total}` : "Add photos"}
        </FileButton>
      </DropArea>
      {problems.length > 0 && (
        <Notice tone="error">
          <ul className="space-y-1 wrap-anywhere">
            {problems.map((problem) => (
              <li key={problem}>{problem}</li>
            ))}
          </ul>
        </Notice>
      )}
    </div>
  );
}

interface PhotoCardProps {
  photo: Photo;
  number: number;
  onEarlier?: () => void;
  onLater?: () => void;
}

const iconButton =
  "grid size-11 place-items-center rounded-lg text-muted hover:text-white disabled:opacity-30 disabled:hover:text-muted";

function PhotoCard({ photo, number, onEarlier, onLater }: PhotoCardProps) {
  const { change, edit, discard } = useEditor();

  return (
    <li className="overflow-hidden rounded-xl border border-line bg-night">
      <div className="relative aspect-[4/3]">
        <RemoteImage
          src={photo.url}
          alt={photo.caption ?? `Photo ${number}`}
          fill
          sizes="20rem"
          className="object-cover"
        />
      </div>
      <input
        aria-label={`Caption for photo ${number}`}
        value={photo.caption ?? ""}
        maxLength={300}
        placeholder="Add a caption"
        onChange={(event) => edit(editCaption(photo.id, typedOrNull(event.target.value)))}
        className="h-12 w-full border-b border-line bg-transparent px-4 text-base placeholder:text-muted focus:bg-card focus:outline-none sm:text-sm"
      />
      <div className="flex justify-between p-1">
        <div className="flex">
          <button
            type="button"
            onClick={onEarlier}
            disabled={!onEarlier}
            aria-label={`Move photo ${number} earlier`}
            className={iconButton}
          >
            <ArrowLeft aria-hidden className="size-4" />
          </button>
          <button
            type="button"
            onClick={onLater}
            disabled={!onLater}
            aria-label={`Move photo ${number} later`}
            className={iconButton}
          >
            <ArrowRight aria-hidden className="size-4" />
          </button>
        </div>
        <div className="flex">
          <button
            type="button"
            aria-pressed={photo.is_featured}
            aria-label={`Feature photo ${number}`}
            title="Shown first and larger"
            onClick={() =>
              change(
                () => websiteService.updatePhoto(photo.id, { is_featured: !photo.is_featured }),
                photo.is_featured ? "No longer featured." : "Featured first in the gallery.",
              )
            }
            className={cn(iconButton, photo.is_featured && "text-gold hover:text-gold")}
          >
            <Star aria-hidden className="size-4" fill={photo.is_featured ? "currentColor" : "none"} />
          </button>
          <ConfirmButton
            label={`Delete photo ${number}`}
            title="Delete this photo?"
            text="It is removed from the website and from storage. This can't be undone."
            confirm="Delete photo"
            onConfirm={() => {
              discard(captionKey(photo.id));
              return change(() => websiteService.removePhoto(photo.id), "Photo deleted.");
            }}
            className={iconButton}
          >
            <Trash2 aria-hidden className="size-4" />
          </ConfirmButton>
        </div>
      </div>
    </li>
  );
}
