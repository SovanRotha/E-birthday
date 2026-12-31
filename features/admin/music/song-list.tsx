"use client";

import { Music2, Pause, Pencil, Play, Trash2 } from "lucide-react";
import { useCallback, useState } from "react";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { RemoteImage } from "@/components/ui/remote-image";
import { Switch } from "@/components/ui/switch";
import { useToasts } from "@/components/ui/toast";
import { useAudioPreview } from "@/hooks/use-audio-preview";
import { adminService } from "@/services/admin-service";
import { websiteService } from "@/services/website-service";
import type { MusicRow } from "@/types/admin";
import { iconButton, listStyles } from "../row-styles";
import { useAdminAction } from "../use-admin-action";
import { EditSongDialog } from "./edit-song-dialog";

export function SongList({ songs }: { songs: MusicRow[] }) {
  const { notify } = useToasts();
  const { playing, toggle } = useAudioPreview(
    useCallback(() => notify("That song couldn't be played."), [notify]),
  );
  const [editingId, setEditingId] = useState<number | null>(null);
  const editing = songs.find(({ id }) => id === editingId);

  return (
    <>
      <ul className={listStyles}>
        {songs.map((song) => (
          <Song
            key={song.id}
            song={song}
            playing={playing === song.id}
            onToggle={() => toggle(song.id, song.url)}
            onEdit={() => setEditingId(song.id)}
          />
        ))}
      </ul>
      {editing && <EditSongDialog key={editing.id} song={editing} onClose={() => setEditingId(null)} />}
    </>
  );
}

interface SongProps {
  song: MusicRow;
  playing: boolean;
  onToggle: () => void;
  onEdit: () => void;
}

function Song({ song, playing, onToggle, onEdit }: SongProps) {
  const { pending, run } = useAdminAction();
  const PlayIcon = playing ? Pause : Play;
  const uses = `${song.websites_count} ${song.websites_count === 1 ? "website" : "websites"}`;

  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-4 sm:px-5">
      <button
        type="button"
        aria-label={`${playing ? "Stop" : "Listen to"} ${song.title}`}
        onClick={onToggle}
        className="group relative grid size-12 shrink-0 place-items-center overflow-hidden rounded-lg bg-card"
      >
        {song.cover_image ? (
          <RemoteImage src={song.cover_image} alt="" fill sizes="3rem" className="object-cover" />
        ) : (
          <Music2 aria-hidden className="absolute size-8 text-white/10" />
        )}
        <span className="relative grid size-8 place-items-center rounded-full bg-night/75 group-hover:text-blush">
          <PlayIcon aria-hidden className="size-4" />
        </span>
      </button>
      <div className="min-w-0 flex-1 basis-40">
        <p className="truncate font-medium">{song.title}</p>
        <p className="truncate text-sm text-muted">{song.artist ?? "Unknown artist"}</p>
      </div>
      <div className="min-w-0 text-sm text-muted max-sm:basis-full sm:w-44">
        <p className="truncate">{song.uploader ? `Uploaded by ${song.uploader.name}` : "Library"}</p>
        <p>On {uses}</p>
      </div>
      <div className="flex items-center gap-1 max-sm:w-full max-sm:justify-between">
        <Switch
          label={song.is_active ? "Active" : "Inactive"}
          name={`${song.title} can be chosen`}
          checked={song.is_active}
          disabled={pending}
          onChange={(is_active) =>
            run(() => adminService.updateMusic(song.id, { is_active }), {
              done: is_active ? "People can choose this song." : "Nobody new can choose this song.",
            })
          }
        />
        <div className="flex">
          <button type="button" aria-label={`Edit ${song.title}`} onClick={onEdit} className={iconButton}>
            <Pencil aria-hidden className="size-4" />
          </button>
          <ConfirmButton
            label={`Delete ${song.title}`}
            title={`Delete "${song.title}"?`}
            text={
              song.websites_count > 0
                ? `It is playing on ${uses}, which go quiet. To only stop new websites from using it, switch it off.`
                : "No website uses it. This can't be undone."
            }
            confirm="Delete song"
            onConfirm={() => run(() => websiteService.removeMusic(song.id), { done: "Song deleted." })}
            className={iconButton}
          >
            <Trash2 aria-hidden className="size-4" />
          </ConfirmButton>
        </div>
      </div>
    </li>
  );
}
