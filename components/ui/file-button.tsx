"use client";

import { Upload } from "lucide-react";
import { useRef } from "react";
import { Button } from "./button";
import type { ButtonVariant } from "./button-styles";

interface FileButtonProps {
  accept: string;
  multiple?: boolean;
  pending?: boolean;
  variant?: ButtonVariant;
  onFiles: (files: File[]) => void;
  children: string;
}

export function FileButton({
  accept,
  multiple,
  pending,
  variant = "secondary",
  onFiles,
  children,
}: FileButtonProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <>
      <Button variant={variant} pending={pending} onClick={() => inputRef.current?.click()}>
        {!pending && <Upload aria-hidden className="size-4" />}
        {children}
      </Button>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        hidden
        onChange={(event) => {
          const files = Array.from(event.target.files ?? []);
          // Allows choosing the same file again after an error.
          event.target.value = "";
          if (files.length > 0) onFiles(files);
        }}
      />
    </>
  );
}
