"use client";

import { Controller } from "react-hook-form";
import { z } from "zod";
import { Switch } from "@/components/ui/switch";
import { TextArea } from "@/components/ui/text-area";
import { textOrNull } from "@/features/websites/schemas";
import type { Settings } from "@/types/admin";
import { SettingsPanel } from "./settings-panel";
import { useSettingsForm } from "./use-settings-form";

const schema = z.object({
  maintenance_mode: z.boolean(),
  maintenance_message: z.string().max(300, "Use 300 characters or fewer."),
});

export function MaintenanceSettings({ settings }: { settings: Settings }) {
  const form = useSettingsForm({
    schema,
    defaultValues: {
      maintenance_mode: settings.maintenance_mode,
      maintenance_message: settings.maintenance_message ?? "",
    },
    toSettings: (values) => ({ ...values, maintenance_message: textOrNull(values.maintenance_message) }),
  });

  return (
    <SettingsPanel
      title="Maintenance"
      text="Closes the platform while you work on it. Visitors and users see your message instead of birthday websites. Staff can still sign in."
      form={form}
    >
      <Controller
        control={form.control}
        name="maintenance_mode"
        render={({ field }) => (
          <Switch label="Close the platform" checked={field.value} onChange={field.onChange} />
        )}
      />
      <TextArea
        label="Message"
        rows={2}
        placeholder="We are making some improvements and will be back soon."
        {...form.field("maintenance_message")}
      />
    </SettingsPanel>
  );
}
