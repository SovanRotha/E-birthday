"use client";

import { type ReactNode, createContext, use, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ApiError } from "@/lib/api/error";
import { cn } from "@/lib/cn";

interface Toasts {
  /** Confirms something in the corner of the screen. */
  notify: (message: string) => void;
  /** Reports a failed API call. Anything else is a bug and is thrown again. */
  reportProblem: (error: unknown) => void;
}

const ToastContext = createContext<Toasts | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<{ message: string; tone: "done" | "problem" } | null>(null);

  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!toast) return;
    // The browser stacks popovers by when they open, so reopening puts it above any dialog.
    boxRef.current?.hidePopover();
    boxRef.current?.showPopover();
    const timer = window.setTimeout(() => setToast(null), toast.tone === "done" ? 3000 : 8000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const notify = useCallback((message: string) => setToast({ message, tone: "done" }), []);
  const reportProblem = useCallback((error: unknown) => {
    if (!(error instanceof ApiError)) throw error;
    setToast({ message: Object.values(error.fields)[0] ?? error.message, tone: "problem" });
  }, []);
  const toasts = useMemo(() => ({ notify, reportProblem }), [notify, reportProblem]);

  return (
    <ToastContext value={toasts}>
      {children}
      <p aria-live="polite" className="sr-only">
        {toast?.message}
      </p>
      <div
        ref={boxRef}
        popover="manual"
        aria-hidden
        className="pointer-events-none inset-x-4 top-auto bottom-4 mx-auto w-fit max-w-[calc(100vw-2rem)] bg-transparent text-white"
      >
        {toast && (
          <p
            className={cn(
              "rounded-xl border bg-card px-5 py-3 text-sm shadow-panel",
              toast.tone === "done" ? "border-gold/60" : "border-danger/70",
            )}
          >
            {toast.message}
          </p>
        )}
      </div>
    </ToastContext>
  );
}

export function useToasts(): Toasts {
  const toasts = use(ToastContext);
  if (!toasts) throw new Error("useToasts must be used inside a ToastProvider");
  return toasts;
}
