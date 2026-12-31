"use client";

import { cn } from "@/lib/cn";
import { type Side, useEditorView } from "./editor-view";
import { parts } from "./parts";

/** Switches the right sidebar on wide screens. Small screens use the bottom bar. */
export function SideTabs() {
  const { side, item, openSide } = useEditorView();
  const tabs: ReadonlyArray<{ id: Side; label: string }> = [
    { id: "part", label: parts[item].name },
    { id: "style", label: "Style" },
  ];

  return (
    <div className="sticky top-0 z-10 flex border-b border-line bg-dusk px-3 max-lg:hidden">
      {tabs.map(({ id, label }) => (
        <button
          key={id}
          type="button"
          aria-pressed={side === id}
          onClick={() => openSide(id)}
          className={cn(
            "-mb-px min-h-12 flex-1 border-b-2 px-3 text-sm font-medium transition-colors",
            side === id ? "border-blush text-white" : "border-transparent text-muted hover:text-white",
          )}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
