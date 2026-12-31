"use client";

import { type ReactNode, createContext, use, useMemo, useState } from "react";
import type { PreviewItem } from "@/features/birthday/page-context";

export type Tool = "sections" | "themes" | "backgrounds" | "media" | "music" | "settings";
export type Side = "part" | "style";

interface EditorView {
  /** The part of the page being worked on. */
  item: PreviewItem;
  tool: Tool;
  side: Side;
  /** On small screens one of the two sidebars covers the lower half, or neither does. */
  sheet: "tool" | "side" | null;
  selectItem: (item: PreviewItem) => void;
  openTool: (tool: Tool) => void;
  openSide: (side: Side) => void;
  closeSheet: () => void;
}

const ViewContext = createContext<EditorView | null>(null);

/** Where the owner is in the editor. Nothing here is saved. */
export function EditorViewProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<Pick<EditorView, "item" | "tool" | "side" | "sheet">>({
    item: "greeting",
    tool: "sections",
    side: "part",
    sheet: null,
  });

  const view = useMemo<EditorView>(() => {
    const go = (change: Partial<typeof state>) => setState((current) => ({ ...current, ...change }));
    return {
      ...state,
      selectItem: (item) => go({ item, side: "part", sheet: "side" }),
      openTool: (tool) => go({ tool, sheet: "tool" }),
      openSide: (side) => go({ side, sheet: "side" }),
      closeSheet: () => go({ sheet: null }),
    };
  }, [state]);

  return <ViewContext value={view}>{children}</ViewContext>;
}

export function useEditorView(): EditorView {
  const view = use(ViewContext);
  if (!view) throw new Error("useEditorView must be used inside an EditorViewProvider");
  return view;
}
