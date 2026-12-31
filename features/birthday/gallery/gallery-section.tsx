"use client";

import { useState } from "react";
import { RemoteImage } from "@/components/ui/remote-image";
import { cn } from "@/lib/cn";
import type { GalleryLayout, PageContent, Photo } from "@/types/website";
import { defaultText } from "../defaults";
import { Section } from "../section";
import { PhotoViewer } from "./photo-viewer";

interface GallerySectionProps {
  title: string | null;
  content: PageContent["gallery"];
}

const lists: Record<GalleryLayout, string> = {
  grid: "grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4",
  masonry: "columns-2 gap-3 sm:columns-3 sm:gap-4",
  polaroid: "flex flex-wrap justify-center gap-x-4 gap-y-8 sm:gap-x-10 sm:gap-y-12",
};

/** A fixed rhythm looks hand-placed, and is the same on the server and in the browser. */
const tilts = ["-rotate-3", "rotate-2", "-rotate-1", "rotate-3", "-rotate-2"];

export function GallerySection({ title, content }: GallerySectionProps) {
  const [open, setOpen] = useState<number | null>(null);
  // The featured photo leads, whatever its place in the order.
  const photos = [...content.photos].sort((a, b) => Number(b.is_featured) - Number(a.is_featured));
  const { layout } = content;

  return (
    <Section title={title ?? defaultText.sectionTitles.gallery}>
      <ul className={lists[layout]}>
        {photos.map((photo, index) => {
          const button = {
            onClick: () => setOpen(index),
            "aria-label": `Open photo ${index + 1}${photo.caption ? `: ${photo.caption}` : ""}`,
          };

          return (
            <li
              key={photo.id}
              className={cn(
                layout === "masonry" && "mb-3 break-inside-avoid sm:mb-4",
                layout === "polaroid" && "w-[calc(50%-0.5rem)] sm:w-[calc((100%-5rem)/3)]",
                layout === "grid" && photo.is_featured && "col-span-2 row-span-2",
              )}
            >
              {layout === "polaroid" ? (
                <Polaroid photo={photo} tilt={tilts[index % tilts.length]} {...button} />
              ) : (
                <Tile photo={photo} square={layout === "grid"} {...button} />
              )}
            </li>
          );
        })}
      </ul>
      {open !== null && (
        <PhotoViewer photos={photos} index={open} onChange={setOpen} onClose={() => setOpen(null)} />
      )}
    </Section>
  );
}

interface PhotoButtonProps {
  photo: Photo;
  onClick: () => void;
  "aria-label": string;
}

function Tile({ photo, square, ...button }: PhotoButtonProps & { square: boolean }) {
  return (
    <button
      type="button"
      className="group relative block w-full overflow-hidden rounded-theme bg-t-surface shadow-panel outline-t-primary"
      style={{ aspectRatio: square ? 1 : ratio(photo) }}
      {...button}
    >
      <RemoteImage
        src={photo.url}
        alt=""
        fill
        sizes={photo.is_featured ? "(min-width: 640px) 40rem, 100vw" : "(min-width: 640px) 20rem, 50vw"}
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      {photo.caption && (
        <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 to-transparent px-4 pt-10 pb-3 text-left text-sm text-white">
          <span className="line-clamp-2 wrap-anywhere">{photo.caption}</span>
        </span>
      )}
    </button>
  );
}

function Polaroid({ photo, tilt, ...button }: PhotoButtonProps & { tilt: string }) {
  return (
    <button
      type="button"
      className={cn(
        "block w-full bg-[#fffdf9] p-2.5 text-[#3b2a24] shadow-xl outline-t-primary transition-transform duration-300 hover:z-10 hover:scale-105 hover:rotate-0 sm:p-4",
        tilt,
      )}
      {...button}
    >
      <span className="relative block aspect-square overflow-hidden bg-black/5">
        <RemoteImage
          src={photo.url}
          alt=""
          fill
          sizes="(min-width: 640px) 18rem, 45vw"
          className="object-cover"
        />
      </span>
      <span className="mt-2 block min-h-10 font-t-script text-lg leading-tight sm:mt-3 sm:min-h-12 sm:text-2xl">
        <span className="line-clamp-2 wrap-anywhere">{photo.caption}</span>
      </span>
    </button>
  );
}

const ratio = ({ width, height }: Photo) => (width && height ? `${width} / ${height}` : 1);
