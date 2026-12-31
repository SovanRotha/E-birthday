"use client";

import { Controller } from "react-hook-form";
import { z } from "zod";
import { Checkbox } from "@/components/ui/checkbox";
import { TextField } from "@/components/ui/text-field";
import { typeName } from "@/lib/upload-types";
import type { Settings } from "@/types/admin";
import type { UploadKind } from "@/types/platform";
import { SettingsPanel } from "./settings-panel";
import { useSettingsForm } from "./use-settings-form";

const kinds: ReadonlyArray<{ kind: UploadKind; size: string; types: string }> = [
  { kind: "image", size: "Largest photo (MB)", types: "Photo types" },
  { kind: "audio", size: "Largest song (MB)", types: "Song types" },
  { kind: "video", size: "Largest video (MB)", types: "Video types" },
];

const between = (highest: number) =>
  z
    .string()
    .trim()
    .refine(
      (value) => /^\d{1,4}$/.test(value) && Number(value) >= 1 && Number(value) <= highest,
      `Enter a whole number from 1 to ${highest}.`,
    );
const types = z.array(z.string()).min(1, "Allow at least one type.");

export function UploadSettings({ settings }: { settings: Settings }) {
  const { ceiling_mb } = settings.options;
  const form = useSettingsForm({
    schema: z.object({
      image_max_mb: between(ceiling_mb.image),
      audio_max_mb: between(ceiling_mb.audio),
      video_max_mb: between(ceiling_mb.video),
      photos_per_website: between(200),
      image_types: types,
      audio_types: types,
      video_types: types,
    }),
    defaultValues: {
      image_max_mb: String(settings.image_max_mb),
      audio_max_mb: String(settings.audio_max_mb),
      video_max_mb: String(settings.video_max_mb),
      photos_per_website: String(settings.photos_per_website),
      image_types: settings.image_types,
      audio_types: settings.audio_types,
      video_types: settings.video_types,
    },
    toSettings: (values) => ({
      ...values,
      image_max_mb: Number(values.image_max_mb),
      audio_max_mb: Number(values.audio_max_mb),
      video_max_mb: Number(values.video_max_mb),
      photos_per_website: Number(values.photos_per_website),
    }),
  });

  return (
    <SettingsPanel
      title="Uploads"
      text="Applies to new files. Files uploaded before stay as they are."
      form={form}
    >
      {kinds.map(({ kind, size, types: legend }) => (
        <div key={kind} className="grid gap-x-8 gap-y-4 border-b border-line pb-6 md:grid-cols-[14rem_1fr]">
          <TextField
            label={size}
            inputMode="numeric"
            autoComplete="off"
            hint={`Up to ${ceiling_mb[kind]}.`}
            {...form.field(`${kind}_max_mb`)}
          />
          <Controller
            control={form.control}
            name={`${kind}_types`}
            render={({ field, fieldState }) => (
              <fieldset>
                <legend className="mb-1 text-sm font-medium">{legend}</legend>
                <div className="flex flex-wrap gap-x-6">
                  {settings.options.types[kind].map((type) => (
                    <Checkbox
                      key={type}
                      label={typeName(type)}
                      checked={field.value.includes(type)}
                      onChange={(checked) =>
                        field.onChange(
                          // Keeps the order of the full list, so undoing a change is no change.
                          settings.options.types[kind].filter((item) =>
                            item === type ? checked : field.value.includes(item),
                          ),
                        )
                      }
                    />
                  ))}
                </div>
                {fieldState.error && <p className="text-sm text-danger">{fieldState.error.message}</p>}
              </fieldset>
            )}
          />
        </div>
      ))}
      <TextField
        label="Photos in one gallery"
        inputMode="numeric"
        autoComplete="off"
        className="md:w-56"
        {...form.field("photos_per_website")}
      />
    </SettingsPanel>
  );
}
