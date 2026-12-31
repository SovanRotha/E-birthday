"use client";

import { z } from "zod";
import { TextField } from "@/components/ui/text-field";
import type { Settings } from "@/types/admin";
import { SettingsPanel } from "./settings-panel";
import { SettingsPicture } from "./settings-picture";
import { useSettingsForm } from "./use-settings-form";

const schema = z.object({
  platform_name: z.string().trim().min(1, "Enter a name.").max(60, "Use 60 characters or fewer."),
});

export function BrandSettings({ settings }: { settings: Settings }) {
  const form = useSettingsForm({
    schema,
    defaultValues: { platform_name: settings.platform_name },
    toSettings: (values) => values,
  });

  return (
    <SettingsPanel
      title="Brand"
      text="Shown at the top of every page and in browser tabs."
      form={form}
      pictures={
        <>
          <SettingsPicture image="logo" label="Logo" hint="Shown beside the name." src={settings.logo} />
          <SettingsPicture
            image="favicon"
            label="Favicon"
            hint="The small square picture in browser tabs."
            src={settings.favicon}
          />
        </>
      }
    >
      <TextField label="Platform name" autoComplete="off" {...form.field("platform_name")} />
    </SettingsPanel>
  );
}
