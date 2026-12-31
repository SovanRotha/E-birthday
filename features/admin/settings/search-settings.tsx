"use client";

import { Controller } from "react-hook-form";
import { z } from "zod";
import { Switch } from "@/components/ui/switch";
import { TextArea } from "@/components/ui/text-area";
import { TextField } from "@/components/ui/text-field";
import { textOrNull } from "@/features/websites/schemas";
import type { Settings } from "@/types/admin";
import { SettingsPanel } from "./settings-panel";
import { useSettingsForm } from "./use-settings-form";

const schema = z.object({
  seo_title: z.string().max(100, "Use 100 characters or fewer."),
  seo_description: z.string().max(300, "Use 300 characters or fewer."),
  seo_indexable: z.boolean(),
});

export function SearchSettings({ settings }: { settings: Settings }) {
  const form = useSettingsForm({
    schema,
    defaultValues: {
      seo_title: settings.seo_title ?? "",
      seo_description: settings.seo_description ?? "",
      seo_indexable: settings.seo_indexable,
    },
    toSettings: (values) => ({
      ...values,
      seo_title: textOrNull(values.seo_title),
      seo_description: textOrNull(values.seo_description),
    }),
  });

  return (
    <SettingsPanel title="Search engines" text="How the platform appears in search results." form={form}>
      <TextField
        label="Title"
        autoComplete="off"
        placeholder={`${settings.platform_name}: birthday websites worth opening`}
        {...form.field("seo_title")}
      />
      <TextArea
        label="Description"
        rows={2}
        placeholder="Make a personal birthday website for someone you love, and send it as a link."
        {...form.field("seo_description")}
      />
      <div>
        <Controller
          control={form.control}
          name="seo_indexable"
          render={({ field }) => (
            <Switch
              label="Let search engines list the platform"
              checked={field.value}
              onChange={field.onChange}
            />
          )}
        />
        <p className="mt-1 text-sm text-muted">
          When this is off, no birthday website is listed either, whatever its owner chose.
        </p>
      </div>
    </SettingsPanel>
  );
}
