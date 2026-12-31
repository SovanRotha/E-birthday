"use client";

import type { DefaultValues, FieldValues } from "react-hook-form";
import type { z } from "zod";
import { useToasts } from "@/components/ui/toast";
import { useApiForm } from "@/hooks/use-api-form";
import { adminService } from "@/services/admin-service";
import type { Settings } from "@/types/admin";
import { refreshCached } from "../refresh-actions";

interface Options<T extends FieldValues> {
  schema: z.ZodType<T, T>;
  defaultValues: T;
  toSettings: (values: T) => Partial<Settings>;
}

/** One part of the settings. Saving also renews what visitors get from the cache. */
export function useSettingsForm<T extends FieldValues>({ schema, defaultValues, toSettings }: Options<T>) {
  const { notify } = useToasts();
  const form = useApiForm<T>({
    schema,
    defaultValues: defaultValues as DefaultValues<T>,
    onSubmit: async (values) => {
      const input = toSettings(values);
      await adminService.updateSettings(input);
      form.reset(values);
      if ("default_theme_id" in input) await refreshCached("themes");
      await refreshCached("platform");
      notify("Settings saved.");
    },
  });

  return form;
}
