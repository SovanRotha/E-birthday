"use client";

import { type ReactNode, useState } from "react";
import { Button } from "./button";
import { Modal } from "./modal";

interface ConfirmButtonProps {
  /** The visible button. */
  children: ReactNode;
  className?: string;
  label?: string;
  title: string;
  text: string;
  confirm: string;
  onConfirm: () => Promise<unknown>;
}

/** A button for something that cannot be undone. Asks first. */
export function ConfirmButton({
  children,
  className,
  label,
  title,
  text,
  confirm,
  onConfirm,
}: ConfirmButtonProps) {
  const [asking, setAsking] = useState(false);
  const [pending, setPending] = useState(false);

  async function run() {
    setPending(true);
    try {
      await onConfirm();
    } finally {
      setPending(false);
      setAsking(false);
    }
  }

  return (
    <>
      <button type="button" aria-label={label} onClick={() => setAsking(true)} className={className}>
        {children}
      </button>
      {asking && (
        <Modal
          onClose={() => !pending && setAsking(false)}
          aria-label={title}
          className="w-[min(26rem,calc(100vw-2rem))] rounded-panel border border-line bg-dusk p-6 text-white sm:p-8"
        >
          <h2 className="text-2xl leading-tight wrap-anywhere">{title}</h2>
          <p className="mt-3 mb-7 text-muted">{text}</p>
          <div className="flex flex-wrap justify-end gap-3">
            <Button variant="secondary" onClick={() => setAsking(false)} disabled={pending}>
              Keep it
            </Button>
            <Button onClick={run} pending={pending}>
              {confirm}
            </Button>
          </div>
        </Modal>
      )}
    </>
  );
}
