import { ChevronDown } from "lucide-react";
import type { ComponentProps } from "react";
import { Field, type FieldProps, controlStyles } from "./field";

export function SelectField({
  label,
  error,
  hint,
  className,
  ...props
}: ComponentProps<"select"> & FieldProps) {
  return (
    <Field label={label} error={error} hint={hint} className={className}>
      {(field) => (
        <div className="relative">
          <select className={controlStyles(error, "h-12 appearance-none pr-11")} {...field} {...props} />
          <ChevronDown
            aria-hidden
            className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted"
          />
        </div>
      )}
    </Field>
  );
}
