"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { swapped } from "@/lib/swapped";
import { videoEmbedUrl } from "@/lib/video";
import { websiteService } from "@/services/website-service";
import { useEditor } from "../editor-context";
import { ItemRow } from "./item-row";
import { PartPane } from "./part-pane";
import { VideoForm } from "./video-form";

export function VideosSettings() {
  const { website, change } = useEditor();
  const [editing, setEditing] = useState<number | "new" | null>(null);
  const close = () => setEditing(null);
  const { videos } = website;

  function mover(index: number, step: 1 | -1) {
    if (!videos[index + step]) return;
    const order = swapped(videos, index, index + step);
    return () =>
      void change(
        () =>
          websiteService.orderVideos(
            website.id,
            order.map(({ id }) => id),
          ),
        "Order saved.",
        (current) => ({ ...current, videos: order }),
      );
  }

  return (
    <PartPane type="videos">
      <ul className="space-y-3">
        {videos.map((video, index) =>
          editing === video.id ? (
            <li key={video.id}>
              <VideoForm video={video} onDone={close} />
            </li>
          ) : (
            <ItemRow
              key={video.id}
              title={video.title ?? `Video ${index + 1}`}
              detail={
                videoEmbedUrl(video.url) ? new URL(video.url).hostname.replace(/^www\./, "") : "Uploaded"
              }
              image={video.thumbnail_url}
              onEarlier={mover(index, -1)}
              onLater={mover(index, 1)}
              onEdit={() => setEditing(video.id)}
              deletion={{
                text: "It is removed from the website, and an uploaded file is deleted. This can't be undone.",
                confirm: "Delete video",
              }}
              onDelete={() => change(() => websiteService.removeVideo(video.id), "Video deleted.")}
            />
          ),
        )}
      </ul>
      <div>
        {editing === "new" ? (
          <VideoForm onDone={close} />
        ) : (
          <Button onClick={() => setEditing("new")}>
            <Plus aria-hidden className="size-4" />
            Add a video
          </Button>
        )}
      </div>
    </PartPane>
  );
}
