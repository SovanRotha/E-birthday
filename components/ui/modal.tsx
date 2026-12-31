"use client";

import { type ComponentProps, useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

interface ModalProps extends Omit<ComponentProps<"dialog">, "open" | "onClose"> {
  onClose: () => void;
}

/**
 * A native modal dialog: the browser keeps focus inside, closes it on Escape and
 * returns focus afterwards. Mounted means open; clicking the backdrop closes it.
 */
export function Modal({ onClose, className, children, ...props }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
      dialog?.close();
    };
  }, []);

  return (
    <dialog
      ref={ref}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className={cn("m-auto animate-[dialog-in_0.25s_ease-out] backdrop:bg-black/75", className)}
      {...props}
    >
      {children}
    </dialog>
  );
}
