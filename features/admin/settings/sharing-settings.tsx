"use client";

import { z } from "zod";
import { TextArea } from "@/components/ui/text-area";
import { TextField } from "@/components/ui/text-field";
import { textOrNull } from "@/features/websites/schemas";
import type { Settings } from "@/types/admin";
import { SettingsPanel } from "./settings-panel";
import { SettingsPicture } from "./settings-picture";
import { useSettingsForm } from "./use-settings-form";

const schema = z.object({
  share_title: z.string().max(100, "Use 100 characters or fewer."),
  share_description: z.string().max(300, "Use 300 characters or fewer."),
});

export function SharingSettings({ settings }: { settings: Settings }) {
  const form = useSettingsForm({
    schema,
    defaultValues: {
      share_title: settings.share_title ?? "",
      share_description: settings.share_description ?? "",
    },
    toSettings: (values) => ({
      share_title: textOrNull(values.share_title),
      share_description: textOrNull(values.share_description),
    }),
  });

  return (
    <SettingsPanel
      title="Sharing"
      text="The card people see when the platform's own address is posted in a chat or on social media. Birthday websites have their own."
      form={form}
      pictures={
        <SettingsPicture
          image="share_image"
          label="Picture"
          hint="1200 × 630 pixels works everywhere."
          src={settings.share_image}
          shape="wide"
        />
      }
    >
      <TextField
        label="Title"
        autoComplete="off"
        hint="Empty uses the search title below."
        {...form.field("share_title")}
      />
      <TextArea label="Description" rows={2} {...form.field("share_description")} />
    </SettingsPanel>
  );
}
