"use client";

import { useRouter } from "next/navigation";
import { Controller, type FieldPathByValue, useWatch } from "react-hook-form";
import type { z } from "zod";
import { Button } from "@/components/ui/button";
import { Notice } from "@/components/ui/notice";
import { Panel } from "@/components/ui/panel";
import { SelectField } from "@/components/ui/select-field";
import { TextArea } from "@/components/ui/text-area";
import { TextField } from "@/components/ui/text-field";
import { useToasts } from "@/components/ui/toast";
import { ThemeCard } from "@/features/themes/theme-card";
import { textOrNull } from "@/features/websites/schemas";
import { useApiForm } from "@/hooks/use-api-form";
import { themeFont, themeFontNames } from "@/lib/theme-fonts";
import { adminService } from "@/services/admin-service";
import type { ThemeRow } from "@/types/admin";
import type { ThemeConfiguration } from "@/types/theme";
import { refreshCached } from "../refresh-actions";
import { ColorField } from "@/components/ui/color-field";
import { ContrastWarnings } from "@/features/themes/contrast-warnings";
import {
  animations,
  backgrounds,
  buttonFills,
  buttonShapes,
  colors,
  decorations,
  layouts,
} from "@/features/themes/theme-options";
import { themeSchema } from "./theme-schema";

type ThemeValues = z.infer<typeof themeSchema>;

/** Creates a theme, or changes `theme`. The card beside it shows every choice right away. */
export function ThemeForm({ theme, start }: { theme?: ThemeRow; start: ThemeConfiguration }) {
  const router = useRouter();
  const { notify } = useToasts();
  const form = useApiForm({
    schema: themeSchema,
    defaultValues: { name: theme?.name ?? "", description: theme?.description ?? "", configuration: start },
    onSubmit: async (values) => {
      const input = { ...values, description: textOrNull(values.description) };
      if (theme) await adminService.updateTheme(theme.id, input);
      else await adminService.createTheme(input);
      await refreshCached("themes");
      notify("Theme saved.");
      if (theme) form.reset(values);
      else router.push("/admin/themes");
    },
  });
  const configuration = useWatch({ control: form.control, name: "configuration" });
  const name = useWatch({ control: form.control, name: "name" });

  const color = (path: FieldPathByValue<ThemeValues, string>, label: string) => (
    <Controller
      key={path}
      control={form.control}
      name={path}
      render={({ field, fieldState }) => (
        <ColorField
          label={label}
          value={field.value as string}
          error={fieldState.error?.message}
          onChange={field.onChange}
        />
      )}
    />
  );

  return (
    <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_20rem]">
      {/* First on phones, so the effect of a choice is never far away. */}
      <aside className="space-y-4 xl:order-last">
        <div className="space-y-4 xl:sticky xl:top-6">
          <ThemeCard
            theme={{
              id: theme?.id ?? 0,
              slug: "",
              name,
              description: null,
              preview_image: null,
              is_default: false,
              configuration,
            }}
            name="Sophea"
            className="mx-auto max-w-80"
          />
          <ContrastWarnings configuration={configuration} />
        </div>
      </aside>

      <form onSubmit={form.submit} noValidate className="min-w-0 space-y-6">
        {form.formError && <Notice tone="error">{form.formError}</Notice>}
        <Panel className="space-y-6">
          <TextField label="Name" autoComplete="off" {...form.field("name")} />
          <TextArea
            label="Description (optional)"
            rows={2}
            hint="One line that helps people choose."
            {...form.field("description")}
          />
        </Panel>

        <Panel>
          <h2 className="mb-6 text-2xl">Colors</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            {colors.map((entry) => color(`configuration.palette.${entry.name}`, entry.label))}
          </div>
        </Panel>

        <Panel>
          <h2 className="mb-6 text-2xl">Background</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            <SelectField
              label="Style"
              className="sm:col-span-2"
              {...form.field("configuration.background.type")}
            >
              <Options options={backgrounds} />
            </SelectField>
            {color(
              "configuration.background.from",
              configuration.background.type === "solid" ? "Color" : "From",
            )}
            {configuration.background.type !== "solid" && color("configuration.background.to", "To")}
          </div>
        </Panel>

        <Panel>
          <h2 className="mb-6 text-2xl">Typefaces</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            {(["heading", "body", "script"] as const).map((role) => (
              <SelectField
                key={role}
                label={{ heading: "Headings", body: "Reading text", script: "Handwritten lines" }[role]}
                style={{ fontFamily: themeFont(configuration.typography[role]) }}
                {...form.field(`configuration.typography.${role}`)}
              >
                {themeFontNames.map((font) => (
                  <option key={font}>{font}</option>
                ))}
              </SelectField>
            ))}
          </div>
        </Panel>

        <Panel>
          <h2 className="mb-6 text-2xl">Style</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            <SelectField label="Layout of the greeting" {...form.field("configuration.layout")}>
              <Options options={layouts} />
            </SelectField>
            <SelectField label="Decoration" {...form.field("configuration.decoration")}>
              <Options options={decorations} />
            </SelectField>
            <SelectField label="Movement of the decoration" {...form.field("configuration.animation")}>
              <Options options={animations} />
            </SelectField>
            <SelectField label="Button corners" {...form.field("configuration.button.shape")}>
              <Options options={buttonShapes} />
            </SelectField>
            <SelectField label="Button fill" {...form.field("configuration.button.fill")}>
              <Options options={buttonFills} />
            </SelectField>
          </div>
        </Panel>

        <Button type="submit" pending={form.isSubmitting} disabled={theme && !form.formState.isDirty}>
          {theme ? "Save theme" : "Create theme"}
        </Button>
      </form>
    </div>
  );
}

function Options({ options }: { options: ReadonlyArray<{ value: string; label: string }> }) {
  return options.map(({ value, label }) => (
    <option key={value} value={value}>
      {label}
    </option>
  ));
}
