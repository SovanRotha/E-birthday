"use client";

import { Field, controlStyles } from "@/components/ui/field";

interface ColorFieldProps {
  label: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
}

const complete = /^#[0-9a-f]{6}$/i;

/** A colour picker beside its code, so a brand colour can be pasted. */
export function ColorField({ label, value, error, onChange }: ColorFieldProps) {
  return (
    <Field label={label} error={error}>
      {(field) => (
        <div className="flex gap-2">
          <input
            type="color"
            aria-label={`Pick: ${label}`}
            value={complete.test(value) ? value.toLowerCase() : "#000000"}
            onChange={(event) => onChange(event.target.value.toUpperCase())}
            className="h-12 w-14 shrink-0 cursor-pointer rounded-xl border border-outline bg-night p-1.5"
          />
          <input
            {...field}
            value={value}
            maxLength={7}
            autoComplete="off"
            spellCheck={false}
            onChange={(event) => onChange(event.target.value.trim())}
            className={controlStyles(error, "h-12 min-w-0 px-3 font-mono uppercase")}
          />
        </div>
      )}
    </Field>
  );
}
