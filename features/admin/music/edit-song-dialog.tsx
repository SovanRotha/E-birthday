"use client";

import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { Notice } from "@/components/ui/notice";
import { TextField } from "@/components/ui/text-field";
import { PhotoField } from "@/features/websites/photo-field";
import { textOrNull } from "@/features/websites/schemas";
import { useApiForm } from "@/hooks/use-api-form";
import { adminService } from "@/services/admin-service";
import type { MusicRow } from "@/types/admin";
import { useAdminAction } from "../use-admin-action";
import { songSchema } from "./song-schema";

export function EditSongDialog({ song, onClose }: { song: MusicRow; onClose: () => void }) {
  const { pending, run } = useAdminAction();
  const form = useApiForm({
    schema: songSchema,
    defaultValues: { title: song.title, artist: song.artist ?? "" },
    onSubmit: async ({ title, artist }) => {
      const saved = await run(
        () => adminService.updateMusic(song.id, { title, artist: textOrNull(artist) }),
        {
          done: "Song saved.",
        },
      );
      if (saved) onClose();
    },
  });

  return (
    <Modal
      onClose={onClose}
      aria-label={`Edit ${song.title}`}
      className="max-h-[calc(100dvh-2rem)] w-[min(34rem,calc(100vw-2rem))] overflow-y-auto rounded-panel border border-line bg-dusk p-6 text-white sm:p-8"
    >
      <h2 className="mb-6 text-2xl">Edit song</h2>
      <PhotoField
        label="Cover"
        hint="A square picture works best."
        src={song.cover_image}
        pending={pending}
        onChoose={(file) => run(() => adminService.setMusicCover(song.id, file), { done: "Cover saved." })}
        onRemove={() => run(() => adminService.removeMusicCover(song.id), { done: "Cover removed." })}
      />
      <form onSubmit={form.submit} noValidate className="mt-6 space-y-6">
        {form.formError && <Notice tone="error">{form.formError}</Notice>}
        <TextField label="Title" autoComplete="off" {...form.field("title")} />
        <TextField label="Artist (optional)" autoComplete="off" {...form.field("artist")} />
        <div className="flex flex-wrap justify-end gap-3">
          <Button variant="secondary" onClick={onClose}>
            Close
          </Button>
          <Button type="submit" pending={form.isSubmitting} disabled={!form.formState.isDirty}>
            Save song
          </Button>
        </div>
      </form>
    </Modal>
  );
}
