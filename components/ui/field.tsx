import { type ReactNode, useId } from "react";
import { cn } from "@/lib/cn";

export interface FieldProps {
  label: string;
  error?: string;
  hint?: ReactNode;
}

/** Shared look of every text control. 16px text stops iOS from zooming in on focus. */
export function controlStyles(error?: string, className?: string): string {
  return cn(
    "w-full rounded-xl border bg-night/60 px-4 text-base text-white transition-colors placeholder:text-muted/80 focus:border-blush focus:ring-2 focus:ring-blush/40 focus:outline-none",
    error ? "border-danger" : "border-outline",
    className,
  );
}

interface FieldRenderProps {
  id: string;
  "aria-invalid": true | undefined;
  "aria-describedby": string | undefined;
}

/** A label, a control, and one line for a hint or an error, connected for screen readers. */
export function Field({
  label,
  error,
  hint,
  className,
  children,
}: FieldProps & { className?: string; children: (props: FieldRenderProps) => ReactNode }) {
  const id = useId();
  const note = error ?? hint;

  return (
    <div className={cn("space-y-2", className)}>
      <label htmlFor={id} className="block text-sm font-medium">
        {label}
      </label>
      {children({
        id,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": note ? `${id}-note` : undefined,
      })}
      {note && (
        <p id={`${id}-note`} className={cn("text-sm", error ? "text-danger" : "text-muted")}>
          {note}
        </p>
      )}
    </div>
  );
}
