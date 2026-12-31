import { cn } from "@/lib/cn";

interface SwitchProps {
  label: string;
  /** Read out instead of the label, when the label alone is not clear. */
  name?: string;
  checked: boolean;
  disabled?: boolean;
  onChange: (checked: boolean) => void;
}

export function Switch({ label, name, checked, disabled, onChange }: SwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-label={name}
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className="inline-flex min-h-11 items-center gap-3 rounded-lg text-sm disabled:opacity-60"
    >
      <span
        className={cn(
          "flex h-7 w-12 shrink-0 items-center rounded-full border p-0.5 transition-colors",
          checked ? "border-blush bg-blush" : "border-outline bg-night",
        )}
      >
        <span
          className={cn(
            "size-5 rounded-full transition-transform",
            checked ? "translate-x-5 bg-ink" : "bg-muted",
          )}
        />
      </span>
      {label}
    </button>
  );
}
