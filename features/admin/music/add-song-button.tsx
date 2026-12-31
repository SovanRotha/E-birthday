"use client";

import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { usePlatform } from "@/components/layout/platform-provider";
import { Button } from "@/components/ui/button";
import { FileButton } from "@/components/ui/file-button";
import { Modal } from "@/components/ui/modal";
import { Notice } from "@/components/ui/notice";
import { TextField } from "@/components/ui/text-field";
import { useToasts } from "@/components/ui/toast";
import { useApiForm } from "@/hooks/use-api-form";
import { ApiError } from "@/lib/api/error";
import { acceptedTypes, uploadHint } from "@/lib/upload-types";
import { adminService } from "@/services/admin-service";
import { songSchema } from "./song-schema";

export function AddSongButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>
        <Plus aria-hidden className="size-4" />
        Add a song
      </Button>
      {open && <AddSongDialog onClose={() => setOpen(false)} />}
    </>
  );
}

function AddSongDialog({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const platform = usePlatform();
  const { notify } = useToasts();
  const [file, setFile] = useState<File | null>(null);
  const [cover, setCover] = useState<File | null>(null);
  const form = useApiForm({
    schema: songSchema,
    defaultValues: { title: "", artist: "" },
    onSubmit: async (input) => {
      if (!file) throw new ApiError("Choose the song file first.", 422);
      try {
        await adminService.addMusic({ ...input, file, cover });
      } catch (error) {
        // The files are not fields of the form, so their problems are shown above it.
        if (error instanceof ApiError && (error.fields.file || error.fields.cover)) {
          throw new ApiError(error.fields.file ?? error.fields.cover, 422);
        }
        throw error;
      }
      notify(`${input.title} is in the library.`);
      router.refresh();
      onClose();
    },
  });

  function chooseSong([chosen]: File[]) {
    setFile(chosen);
    if (!form.getValues("title")) {
      form.setValue("title", chosen.name.replace(/\.[^.]+$/, "").slice(0, 200), { shouldValidate: true });
    }
  }

  return (
    <Modal
      onClose={() => !form.isSubmitting && onClose()}
      aria-label="Add a song"
      className="max-h-[calc(100dvh-2rem)] w-[min(32rem,calc(100vw-2rem))] overflow-y-auto rounded-panel border border-line bg-dusk p-6 text-white sm:p-8"
    >
      <h2 className="mb-6 text-2xl">Add a song</h2>
      <form onSubmit={form.submit} noValidate className="space-y-6">
        {form.formError && <Notice tone="error">{form.formError}</Notice>}
        <div className="space-y-2">
          <FileButton accept={acceptedTypes(platform, "audio")} onFiles={chooseSong}>
            {file ? "Choose another song" : "Choose the song"}
          </FileButton>
          <p className="text-sm wrap-anywhere text-muted">
            {file?.name ?? `${uploadHint(platform, "audio")}. Only use music you may share.`}
          </p>
        </div>
        <TextField label="Title" autoComplete="off" {...form.field("title")} />
        <TextField label="Artist (optional)" autoComplete="off" {...form.field("artist")} />
        <div className="space-y-2">
          <FileButton accept={acceptedTypes(platform, "image")} onFiles={([chosen]) => setCover(chosen)}>
            {cover ? "Choose another cover" : "Choose a cover (optional)"}
          </FileButton>
          <p className="text-sm wrap-anywhere text-muted">{cover?.name ?? uploadHint(platform, "image")}</p>
        </div>
        <div className="flex flex-wrap justify-end gap-3">
          <Button variant="secondary" onClick={onClose} disabled={form.isSubmitting}>
            Cancel
          </Button>
          <Button type="submit" pending={form.isSubmitting}>
            Add song
          </Button>
        </div>
      </form>
    </Modal>
  );
}
