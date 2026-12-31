"use client";

import { FileVideo2, Music2 } from "lucide-react";
import { useState } from "react";
import { RemoteImage } from "@/components/ui/remote-image";
import { formatSize } from "@/lib/format-size";
import type { MediaRow } from "@/types/admin";
import { Time } from "../time";
import { MediaDialog } from "./media-dialog";
import { purposeNames } from "./names";

export function MediaGrid({ media, folders }: { media: MediaRow[]; folders: string[] }) {
  const [openId, setOpenId] = useState<number | null>(null);
  // Looked up in the current list, so the dialog shows a change as soon as it is saved.
  const open = media.find(({ id }) => id === openId);

  return (
    <>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-3 xl:grid-cols-4">
        {media.map((item, index) => (
          <li key={item.id} className="min-w-0">
            <button
              type="button"
              onClick={() => setOpenId(item.id)}
              className="group block w-full rounded-xl text-left"
            >
              <span className="relative grid aspect-square place-items-center overflow-hidden rounded-xl border border-line bg-dusk text-muted transition-colors group-hover:border-blush/60">
                <Thumbnail item={item} eager={index < 12} />
              </span>
              <span className="mt-2 block truncate text-sm font-medium group-hover:text-blush">
                {item.file_name}
              </span>
              <span className="block truncate text-sm text-muted">
                {item.folder ?? item.website?.birthday_person_name ?? purposeNames[item.purpose]}
              </span>
              <span className="block text-sm text-muted">
                {formatSize(item.size)}, <Time value={item.created_at} />
              </span>
            </button>
          </li>
        ))}
      </ul>
      {open && <MediaDialog key={open.id} item={open} folders={folders} onClose={() => setOpenId(null)} />}
    </>
  );
}

function Thumbnail({ item, eager }: { item: MediaRow; eager: boolean }) {
  if (item.type === "image") {
    return (
      <RemoteImage
        src={item.url}
        alt=""
        loading={eager ? "eager" : "lazy"}
        fill
        sizes="(min-width: 80rem) 14rem, 45vw"
        className="object-cover"
      />
    );
  }
  const Icon = item.type === "video" ? FileVideo2 : Music2;
  return <Icon aria-hidden className="size-10" strokeWidth={1.4} />;
}
