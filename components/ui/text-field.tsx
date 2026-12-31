"use client";

import { Eye, EyeOff } from "lucide-react";
import { type ComponentProps, useState } from "react";
import { Field, type FieldProps, controlStyles } from "./field";

type TextFieldProps = ComponentProps<"input"> & FieldProps;

export function TextField({ label, error, hint, type = "text", className, ...props }: TextFieldProps) {
  const [revealed, setRevealed] = useState(false);
  const isPassword = type === "password";

  return (
    <Field label={label} error={error} hint={hint} className={className}>
      {(field) => (
        <div className="relative">
          <input
            type={isPassword && revealed ? "text" : type}
            className={controlStyles(error, isPassword ? "h-12 pr-12" : "h-12")}
            {...field}
            {...props}
          />
          {isPassword && (
            <button
              type="button"
              onClick={() => setRevealed((value) => !value)}
              aria-label={revealed ? "Hide password" : "Show password"}
              className="absolute inset-y-0 right-0 grid w-12 place-items-center rounded-xl text-muted hover:text-white"
            >
              {revealed ? <EyeOff aria-hidden className="size-4" /> : <Eye aria-hidden className="size-4" />}
            </button>
          )}
        </div>
      )}
    </Field>
  );
}
