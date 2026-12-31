"use client";

import { z } from "zod";
import { SelectField } from "@/components/ui/select-field";
import { TextArea } from "@/components/ui/text-area";
import { TextField } from "@/components/ui/text-field";
import { defaultText } from "@/features/birthday/defaults";
import { textOrNull } from "@/features/websites/schemas";
import type { Settings } from "@/types/admin";
import type { Theme } from "@/types/theme";
import { SettingsPanel } from "./settings-panel";
import { useSettingsForm } from "./use-settings-form";

const schema = z.object({
  default_theme_id: z.string().min(1, "Choose a theme."),
  greeting_title: z.string().max(200, "Use 200 characters or fewer."),
  greeting_message: z.string().max(1000, "Use 1,000 characters or fewer."),
});

export function DefaultSettings({ settings, themes }: { settings: Settings; themes: Theme[] }) {
  const form = useSettingsForm({
    schema,
    defaultValues: {
      default_theme_id: String(settings.default_theme_id),
      greeting_title: settings.greeting_title ?? "",
      greeting_message: settings.greeting_message ?? "",
    },
    toSettings: (values) => ({
      default_theme_id: Number(values.default_theme_id),
      greeting_title: textOrNull(values.greeting_title),
      greeting_message: textOrNull(values.greeting_message),
    }),
  });

  return (
    <SettingsPanel
      title="New websites"
      text="What a website looks like and says until its owner changes it."
      form={form}
    >
      <SelectField label="Default theme" {...form.field("default_theme_id")}>
        {themes.map(({ id, name }) => (
          <option key={id} value={id}>
            {name}
          </option>
        ))}
      </SelectField>
      <TextField
        label="Greeting"
        autoComplete="off"
        placeholder={defaultText.greetingTitle("{name}")}
        hint="{name} becomes the name of the birthday person."
        {...form.field("greeting_title")}
      />
      <TextArea
        label="Message under the greeting"
        placeholder={defaultText.greetingMessage}
        {...form.field("greeting_message")}
      />
    </SettingsPanel>
  );
}
