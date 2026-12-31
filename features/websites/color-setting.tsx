"use client";

import { ColorField } from "@/components/ui/color-field";
import { fieldSchemas } from "./schemas";
import { useSavedText } from "./use-saved-text";

interface ColorSettingProps {
  id: string;
  label: string;
  value: string;
  onChange: (color: string) => void;
}

/** A color that applies once its code is complete. */
export function ColorSetting({ id, label, value, onChange }: ColorSettingProps) {
  const { field, setText } = useSavedText({
    key: `color.${id}`,
    value,
    schema: fieldSchemas.color,
    save: onChange,
  });
  return <ColorField label={label} value={field.value} error={field.error} onChange={setText} />;
}
