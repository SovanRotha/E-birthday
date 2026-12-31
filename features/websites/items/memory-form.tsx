"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Notice } from "@/components/ui/notice";
import { TextArea } from "@/components/ui/text-area";
import { TextField } from "@/components/ui/text-field";
import { useApiForm } from "@/hooks/use-api-form";
import { type MemoryInput, websiteService } from "@/services/website-service";
import type { Memory } from "@/types/website";
import { useEditor } from "../editor-context";
import { type ChosenPhoto, PhotoField, choosePhoto } from "../photo-field";
import { memorySchema, textOrNull } from "../schemas";

/** Adds a memory, or edits the one passed in. */
export function MemoryForm({ memory, onDone }: { memory?: Memory; onDone: () => void }) {
  const { website, refresh, notify } = useEditor();
  // The saved photo's address, a newly chosen photo, or nothing.
  const [photo, setPhoto] = useState<ChosenPhoto | string | null>(memory?.image_url ?? null);

  const form = useApiForm({
    schema: memorySchema,
    defaultValues: {
      title: memory?.title ?? "",
      event_date: memory?.event_date ?? "",
      description: memory?.description ?? "",
      video_url: memory?.video_url ?? "",
    },
    onSubmit: async ({ title, event_date, description, video_url }) => {
      const input: MemoryInput = {
        title,
        event_date: textOrNull(event_date),
        description: textOrNull(description),
        video_url: textOrNull(video_url),
      };
      if (photo === null) input.media_id = null;
      else if (typeof photo !== "string") {
        input.media_id = (await websiteService.uploadImage(website.id, photo.file, "memory")).id;
      }

      await (memory
        ? websiteService.updateMemory(memory.id, input)
        : websiteService.addMemory(website.id, input));
      await refresh();
      notify(memory ? "Memory saved." : "Memory added.");
      onDone();
    },
  });

  return (
    <form onSubmit={form.submit} noValidate className="space-y-6 rounded-xl border border-line bg-night p-4">
      {form.formError && <Notice tone="error">{form.formError}</Notice>}
      <div className="grid gap-6 @md:grid-cols-[1fr_12rem]">
        <TextField label="Title" autoComplete="off" placeholder="Our first trip" {...form.field("title")} />
        <TextField label="Date (optional)" type="date" {...form.field("event_date")} />
      </div>
      <PhotoField
        label="Photo"
        hint="Optional, but it brings the memory back."
        src={typeof photo === "string" ? photo : (photo?.url ?? null)}
        onChoose={(file) => setPhoto(choosePhoto(file))}
        onRemove={() => setPhoto(null)}
      />
      <TextArea label="What happened (optional)" rows={4} {...form.field("description")} />
      <TextField
        label="Video (optional)"
        hint="A link to YouTube or Vimeo."
        type="url"
        inputMode="url"
        autoComplete="off"
        placeholder="https://"
        {...form.field("video_url")}
      />
      <div className="flex flex-wrap gap-3">
        <Button type="submit" pending={form.isSubmitting}>
          {memory ? "Save memory" : "Add memory"}
        </Button>
        <Button variant="ghost" onClick={onDone} disabled={form.isSubmitting}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
