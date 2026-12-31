"use client";

import { ImagePlus } from "lucide-react";
import { usePlatform } from "@/components/layout/platform-provider";
import { Button } from "@/components/ui/button";
import { DropArea } from "@/components/ui/drop-area";
import { FileButton } from "@/components/ui/file-button";
import { RemoteImage } from "@/components/ui/remote-image";
import { cn } from "@/lib/cn";
import { acceptedTypes } from "@/lib/upload-types";

/** A photo picked in a form but not uploaded yet, with an address to show it by. */
export interface ChosenPhoto {
  file: File;
  url: string;
}

export const choosePhoto = (file: File): ChosenPhoto => ({ file, url: URL.createObjectURL(file) });

const shapes = {
  round: "size-24 rounded-full",
  square: "size-24 rounded-xl",
  wide: "aspect-[16/9] w-40 rounded-xl",
};

interface PhotoFieldProps {
  label: string;
  hint: string;
  src: string | null;
  shape?: keyof typeof shapes;
  pending?: boolean;
  onChoose: (file: File) => void;
  onRemove?: () => void;
}

/** One photo: shows it, and takes a new one by button or by dropping it anywhere on the area. */
export function PhotoField({
  label,
  hint,
  src,
  shape = "square",
  pending = false,
  onChoose,
  onRemove,
}: PhotoFieldProps) {
  const platform = usePlatform();

  return (
    <DropArea
      disabled={pending}
      onFiles={([file]) => onChoose(file)}
      className="flex flex-wrap items-center gap-5 p-4 sm:p-5"
    >
      <div
        className={cn(
          "relative grid shrink-0 place-items-center overflow-hidden bg-card text-muted",
          shapes[shape],
        )}
      >
        {src ? (
          <RemoteImage src={src} alt={label} fill sizes="10rem" loading="eager" className="object-cover" />
        ) : (
          <ImagePlus aria-hidden className="size-7" />
        )}
      </div>
      <div className="min-w-44 flex-1">
        <p className="font-medium">{label}</p>
        <p className="mt-1 text-sm text-muted">{hint}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <FileButton
            accept={acceptedTypes(platform, "image")}
            pending={pending}
            onFiles={([file]) => onChoose(file)}
          >
            {`${src ? "Replace" : "Add"} ${label.toLowerCase()}`}
          </FileButton>
          {src && onRemove && (
            <Button
              variant="ghost"
              disabled={pending}
              aria-label={`Remove ${label.toLowerCase()}`}
              onClick={onRemove}
            >
              Remove
            </Button>
          )}
        </div>
      </div>
    </DropArea>
  );
}
