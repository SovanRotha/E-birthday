import { type ReactNode, useId } from "react";
import { cn } from "@/lib/cn";

interface ChoiceGroupProps<T extends string> {
  label: string;
  options: ReadonlyArray<{ value: T; label: string; picture?: ReactNode }>;
  value: T;
  onChange: (value: T) => void;
  className?: string;
}

/** Radio buttons shown as cards, with an optional picture of each choice. */
export function ChoiceGroup<T extends string>({
  label,
  options,
  value,
  onChange,
  className,
}: ChoiceGroupProps<T>) {
  const name = useId();

  return (
    <fieldset className={className}>
      <legend className="mb-2 text-sm font-medium">{label}</legend>
      <div className="flex flex-wrap gap-3">
        {options.map((option) => (
          <label
            key={option.value}
            className={cn(
              "flex min-h-11 min-w-24 flex-1 cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-sm transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-blush",
              option.value === value ? "border-blush bg-blush/10" : "border-outline hover:border-muted",
            )}
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={option.value === value}
              onChange={() => onChange(option.value)}
              className="sr-only"
            />
            {option.picture}
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
