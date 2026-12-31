"use client";

import { useState } from "react";
import { websiteService } from "@/services/website-service";
import { useEditor } from "./editor-context";
import { PhotoField } from "./photo-field";

const slots = {
  profile: {
    label: "Main photo",
    hint: "Framed beside the greeting.",
    shape: "round",
    image: "profile_image",
    remove: websiteService.removeProfileImage,
  },
  cover: {
    label: "Cover photo",
    hint: "Fills the screen behind the greeting.",
    shape: "wide",
    image: "cover_image",
    remove: websiteService.removeCoverImage,
  },
} as const;

/** The main or cover photo. Uploaded as soon as it is chosen. */
export function WebsitePhoto({ slot }: { slot: keyof typeof slots }) {
  const { website, change } = useEditor();
  const [pending, setPending] = useState(false);
  const { label, hint, shape, image, remove } = slots[slot];

  async function run(action: () => Promise<unknown>, done: string) {
    setPending(true);
    await change(action, done);
    setPending(false);
  }

  return (
    <PhotoField
      label={label}
      hint={hint}
      shape={shape}
      src={website[image]}
      pending={pending}
      onChoose={(file) => run(() => websiteService.uploadImage(website.id, file, slot), `${label} saved.`)}
      onRemove={() => run(() => remove(website.id), `${label} removed.`)}
    />
  );
}
