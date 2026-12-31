"use client";

import {
  Images,
  LayoutList,
  type LucideIcon,
  Music2,
  Paintbrush,
  Palette,
  Settings,
  SlidersHorizontal,
  SwatchBook,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { type Tool, useEditorView } from "./editor-view";

const tools: ReadonlyArray<{ id: Tool; label: string; icon: LucideIcon }> = [
  { id: "sections", label: "Sections", icon: LayoutList },
  { id: "themes", label: "Themes", icon: SwatchBook },
  { id: "backgrounds", label: "Backgrounds", icon: Paintbrush },
  { id: "media", label: "Media", icon: Images },
  { id: "music", label: "Music", icon: Music2 },
  { id: "settings", label: "Settings", icon: Settings },
];

/** Beside the tools on wide screens. At the bottom on small ones, where it also opens the right sidebar. */
export function EditorNav() {
  const { tool, side, sheet, openTool, openSide, closeSheet } = useEditorView();

  return (
    <nav
      aria-label="Editor"
      className="shrink-0 border-line bg-night max-lg:order-3 max-lg:overflow-x-auto max-lg:border-t lg:w-22 lg:overflow-y-auto lg:border-r"
    >
      <ul className="flex gap-1 p-1.5 max-lg:w-max lg:flex-col">
        <NavItem
          label="Edit"
          icon={SlidersHorizontal}
          active={sheet === "side" && side === "part"}
          onClick={() => (sheet === "side" && side === "part" ? closeSheet() : openSide("part"))}
          className="lg:hidden"
        />
        <NavItem
          label="Style"
          icon={Palette}
          active={sheet === "side" && side === "style"}
          onClick={() => (sheet === "side" && side === "style" ? closeSheet() : openSide("style"))}
          className="lg:hidden"
        />
        {tools.map(({ id, label, icon }) => (
          <NavItem
            key={id}
            label={label}
            icon={icon}
            chosen={tool === id}
            active={sheet === "tool" && tool === id}
            onClick={() => (sheet === "tool" && tool === id ? closeSheet() : openTool(id))}
          />
        ))}
      </ul>
    </nav>
  );
}

interface NavItemProps {
  label: string;
  icon: LucideIcon;
  /** Shown beside the preview on wide screens, where the tools never close. */
  chosen?: boolean;
  /** Open as a sheet on small screens. */
  active: boolean;
  onClick: () => void;
  className?: string;
}

function NavItem({ label, icon: Icon, chosen = false, active, onClick, className }: NavItemProps) {
  return (
    <li className={className}>
      <button
        type="button"
        aria-current={chosen || active ? "true" : undefined}
        onClick={onClick}
        className={cn(
          "flex min-h-14 w-full min-w-17 flex-col items-center justify-center gap-1.5 rounded-xl px-1.5 text-xs transition-colors lg:min-h-16",
          active && "max-lg:bg-card max-lg:text-white",
          !active && "max-lg:text-muted",
          chosen ? "lg:bg-card lg:text-white" : "lg:text-muted lg:hover:text-white",
        )}
      >
        <Icon aria-hidden className="size-5" />
        {label}
      </button>
    </li>
  );
}
