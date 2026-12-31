import type { ComponentProps } from "react";
import { Field, type FieldProps, controlStyles } from "./field";

export function TextArea({
  label,
  error,
  hint,
  className,
  rows = 4,
  ...props
}: ComponentProps<"textarea"> & FieldProps) {
  return (
    <Field label={label} error={error} hint={hint} className={className}>
      {(field) => (
        <textarea
          rows={rows}
          className={controlStyles(error, "block py-3 leading-relaxed field-sizing-content max-h-[32rem]")}
          {...field}
          {...props}
        />
      )}
    </Field>
  );
}
