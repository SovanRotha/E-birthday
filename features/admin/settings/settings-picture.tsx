"use client";

import { PhotoField } from "@/features/websites/photo-field";
import { type SettingsImage, adminService } from "@/services/admin-service";
import { useAdminAction } from "../use-admin-action";

interface SettingsPictureProps {
  image: SettingsImage;
  label: string;
  hint: string;
  src: string | null;
  shape?: "square" | "wide";
}

/** Saved as soon as it is chosen, and kept in the media library. */
export function SettingsPicture({ image, label, hint, src, shape }: SettingsPictureProps) {
  const { pending, run } = useAdminAction();

  return (
    <PhotoField
      label={label}
      hint={hint}
      src={src}
      shape={shape}
      pending={pending}
      onChoose={(file) =>
        run(() => adminService.setSettingsImage(image, file), { done: `${label} saved.`, cached: "platform" })
      }
      onRemove={() =>
        run(() => adminService.removeSettingsImage(image), { done: `${label} removed.`, cached: "platform" })
      }
    />
  );
}
