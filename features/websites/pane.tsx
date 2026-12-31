import type { ReactNode } from "react";

/** One page of a sidebar. */
export function Pane({ title, text, children }: { title: string; text?: ReactNode; children: ReactNode }) {
  return (
    <section className="p-5">
      {/* Leaves room for the close button on small screens. */}
      <div className="mb-6 max-lg:pr-10">
        <h2 className="text-xl">{title}</h2>
        {text && <p className="mt-1.5 text-sm text-muted">{text}</p>}
      </div>
      <div className="space-y-6">{children}</div>
    </section>
  );
}

/** Related settings under a small heading, with room for an action beside it. */
export function PaneGroup({
  title,
  action,
  children,
}: {
  title: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="space-y-4 border-t border-line pt-5">
      <div className="flex min-h-11 items-center justify-between gap-3">
        <h3 className="font-sans text-base font-semibold">{title}</h3>
        {action}
      </div>
      {children}
    </div>
  );
}
