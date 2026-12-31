import { LoaderCircle } from "lucide-react";
import type { ComponentProps } from "react";
import { type ButtonVariant, buttonStyles } from "./button-styles";

interface ButtonProps extends ComponentProps<"button"> {
  variant?: ButtonVariant;
  /** Shows a spinner and blocks repeat clicks. */
  pending?: boolean;
}

export function Button({
  variant,
  pending = false,
  disabled,
  className,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || pending}
      aria-busy={pending || undefined}
      className={buttonStyles(variant, className)}
      {...props}
    >
      {pending && <LoaderCircle aria-hidden className="size-4 animate-spin" />}
      {children}
    </button>
  );
}
