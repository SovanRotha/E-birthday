"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ChoiceGroup } from "@/components/ui/choice-group";
import { Notice } from "@/components/ui/notice";
import { TextArea } from "@/components/ui/text-area";
import { TextField } from "@/components/ui/text-field";
import { useApiForm } from "@/hooks/use-api-form";
import { ApiError } from "@/lib/api/error";
import { type GiftInput, websiteService } from "@/services/website-service";
import type { Gift, GiftType } from "@/types/website";
import { useEditor } from "../editor-context";
import { type ChosenPhoto, PhotoField, choosePhoto } from "../photo-field";
import { giftSchema, textOrNull } from "../schemas";

const kinds: ReadonlyArray<{ value: GiftType; label: string }> = [
  { value: "text", label: "Message" },
  { value: "image", label: "Photo" },
  { value: "video", label: "Video" },
  { value: "link", label: "Link" },
];

/** Adds a gift box, or edits the one passed in. */
export function GiftForm({ gift, onDone }: { gift?: Gift; onDone: () => void }) {
  const { website, refresh, notify } = useEditor();
  const [kind, setKind] = useState<GiftType>(gift?.gift_type ?? "text");
  const [photo, setPhoto] = useState<ChosenPhoto | null>(null);
  const existingImage = gift?.gift_type === "image" ? gift.media_url : null;

  const form = useApiForm({
    schema: giftSchema,
    defaultValues: {
      title: gift?.title ?? "",
      description: gift?.description ?? "",
      url: gift && (gift.gift_type === "video" || gift.gift_type === "link") ? (gift.media_url ?? "") : "",
    },
    onSubmit: async ({ title, description, url }) => {
      const input: GiftInput = { title, gift_type: kind, description: textOrNull(description) };

      if (kind === "video" || kind === "link") input.url = url;
      if (kind === "image") {
        if (!photo && !existingImage) throw new ApiError("Choose a photo to put in the box.", 422);
        // Without a new file, the gift keeps the photo it has.
        if (photo) input.media_id = (await websiteService.uploadImage(website.id, photo.file, "gift")).id;
      }

      await (gift ? websiteService.updateGift(gift.id, input) : websiteService.addGift(website.id, input));
      await refresh();
      notify(gift ? "Gift saved." : "Gift added.");
      onDone();
    },
  });

  return (
    <form onSubmit={form.submit} noValidate className="space-y-6 rounded-xl border border-line bg-night p-4">
      {form.formError && <Notice tone="error">{form.formError}</Notice>}
      <TextField
        label="Label on the box"
        autoComplete="off"
        placeholder="Open me first"
        {...form.field("title")}
      />
      <ChoiceGroup label="What's inside" options={kinds} value={kind} onChange={setKind} />
      {kind === "image" && (
        <PhotoField
          label="Photo"
          hint="Shown when the box opens."
          src={photo?.url ?? existingImage}
          onChoose={(file) => setPhoto(choosePhoto(file))}
        />
      )}
      {(kind === "video" || kind === "link") && (
        <TextField
          label={kind === "video" ? "YouTube or Vimeo link" : "Link"}
          type="url"
          inputMode="url"
          autoComplete="off"
          placeholder="https://"
          {...form.field("url")}
        />
      )}
      <TextArea
        label={kind === "text" ? "Message" : "Message to go with it (optional)"}
        rows={3}
        {...form.field("description")}
      />
      <div className="flex flex-wrap gap-3">
        <Button type="submit" pending={form.isSubmitting}>
          {gift ? "Save gift" : "Add gift"}
        </Button>
        <Button variant="ghost" onClick={onDone} disabled={form.isSubmitting}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
