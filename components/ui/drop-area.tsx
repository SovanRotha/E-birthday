"use client";

import { type DragEvent, type ReactNode, useState } from "react";
import { cn } from "@/lib/cn";

interface DropAreaProps {
  disabled?: boolean;
  onFiles: (files: File[]) => void;
  className?: string;
  children: ReactNode;
}

/** Accepts dragged files. Always put a FileButton inside: phones and keyboards can't drag. */
export function DropArea({ disabled, onFiles, className, children }: DropAreaProps) {
  const [over, setOver] = useState(false);

  function drop(event: DragEvent) {
    event.preventDefault();
    setOver(false);
    const files = Array.from(event.dataTransfer.files);
    if (!disabled && files.length > 0) onFiles(files);
  }

  return (
    <div
      onDragOver={(event) => {
        // Without this the browser would leave the page and open the file.
        event.preventDefault();
        setOver(!disabled);
      }}
      onDragLeave={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOver(false);
      }}
      onDrop={drop}
      className={cn(
        "rounded-xl border border-dashed transition-colors",
        over ? "border-blush bg-blush/10" : "border-outline bg-night/60",
        className,
      )}
    >
      {children}
    </div>
  );
}
