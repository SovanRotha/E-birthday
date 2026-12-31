import { CircleAlert } from "lucide-react";
import { type ReactNode, useId } from "react";
import { cn } from "@/lib/cn";

/** The look of an input in the page's own colors. */
const control =
  "w-full rounded-xl border bg-t-bg px-4 text-base text-t-text outline-t-primary placeholder:text-t-muted";

interface ThemedFieldProps {
  label: string;
  error?: string;
  children: (props: {
    id: string;
    className: string;
    "aria-invalid": boolean;
    "aria-describedby"?: string;
  }) => ReactNode;
}

export function ThemedField({ label, error, children }: ThemedFieldProps) {
  const id = useId();

  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-medium">
        {label}
      </label>
      {children({
        id,
        className: cn(control, error ? "border-2 border-t-text" : "border-t-muted"),
        "aria-invalid": Boolean(error),
        "aria-describedby": error ? `${id}-error` : undefined,
      })}
      {error && <Problem id={`${id}-error`}>{error}</Problem>}
    </div>
  );
}

/** Themes come in every color, so a problem is marked by a sign instead of by red. */
export function Problem({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <p id={id} role="alert" className="mt-2 flex gap-2 font-medium">
      <CircleAlert aria-hidden className="mt-0.5 size-5 shrink-0" />
      <span>{children}</span>
    </p>
  );
}
