"use client";

import { X } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { Theme } from "@/types/theme";
import type { Website } from "@/types/website";
import { EditorBar } from "./editor-bar";
import { EditorProvider } from "./editor-context";
import { EditorNav } from "./editor-nav";
import { EditorViewProvider, useEditorView } from "./editor-view";
import { ItemSettings } from "./items/item-settings";
import { LivePreview } from "./preview/live-preview";
import { SideTabs } from "./side-tabs";
import { StyleSettings } from "./style-settings";
import { EditorTools } from "./tools/editor-tools";

/** Tools on the left, the live page in the middle, settings of what is selected on the right. */
export function WebsiteEditor({ website, themes }: { website: Website; themes: Theme[] }) {
  return (
    <EditorProvider initialWebsite={website} themes={themes}>
      <EditorViewProvider>
        <EditorLayout />
      </EditorViewProvider>
    </EditorProvider>
  );
}

function EditorLayout() {
  const { sheet, side } = useEditorView();

  return (
    <div className="flex h-dvh flex-col overflow-hidden">
      <EditorBar />
      <div className="flex min-h-0 flex-1 max-lg:flex-col">
        <EditorNav />
        <Sidebar label="Tools" open={sheet === "tool"} className="border-r lg:w-64 xl:w-80">
          <EditorTools />
        </Sidebar>
        <LivePreview />
        <Sidebar label="Settings" open={sheet === "side"} className="border-l lg:w-72 xl:w-84">
          <SideTabs />
          {/* Both stay mounted, so a half-written gift survives a look at the colors. */}
          <div hidden={side !== "part"}>
            <ItemSettings />
          </div>
          <div hidden={side !== "style"}>
            <StyleSettings />
          </div>
        </Sidebar>
      </div>
    </div>
  );
}

interface SidebarProps {
  label: string;
  /** Only matters on small screens, where a sidebar is a sheet under the preview. */
  open: boolean;
  className: string;
  children: ReactNode;
}

function Sidebar({ label, open, className, children }: SidebarProps) {
  const { closeSheet } = useEditorView();

  return (
    <aside
      aria-label={label}
      className={cn(
        "@container relative shrink-0 overflow-y-auto overscroll-contain border-line bg-dusk max-lg:order-2 max-lg:h-[56%] max-lg:border-x-0 max-lg:border-t",
        !open && "max-lg:hidden",
        className,
      )}
    >
      <button
        type="button"
        aria-label={`Close ${label.toLowerCase()}`}
        onClick={closeSheet}
        className="absolute top-3 right-2 z-10 grid size-11 place-items-center rounded-lg text-muted hover:text-white lg:hidden"
      >
        <X aria-hidden className="size-5" />
      </button>
      {children}
    </aside>
  );
}
