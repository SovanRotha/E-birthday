import type { ReactNode } from "react";

export function AdminHeading({ title, text, action }: { title: string; text?: string; action?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
      <div className="min-w-0">
        <h1 className="text-3xl leading-tight wrap-anywhere sm:text-4xl">{title}</h1>
        {text && <p className="mt-2 max-w-[60ch] text-muted">{text}</p>}
      </div>
      {action}
    </div>
  );
}
