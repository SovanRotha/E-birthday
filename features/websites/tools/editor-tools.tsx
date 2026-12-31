"use client";

import type { ReactNode } from "react";
import { type Tool, useEditorView } from "../editor-view";
import { BackgroundsTool } from "./backgrounds-tool";
import { MediaTool } from "./media-tool";
import { MusicTool } from "./music-tool";
import { SectionsTool } from "./sections-tool";
import { SettingsTool } from "./settings-tool";
import { ThemesTool } from "./themes-tool";

const tools: Record<Tool, ReactNode> = {
  sections: <SectionsTool />,
  themes: <ThemesTool />,
  backgrounds: <BackgroundsTool />,
  media: <MediaTool />,
  music: <MusicTool />,
  settings: <SettingsTool />,
};

/** The left sidebar. Every tool stays mounted, so uploads and unfinished fields carry on. */
export function EditorTools() {
  const { tool } = useEditorView();

  return Object.entries(tools).map(([id, content]) => (
    <div key={id} hidden={id !== tool}>
      {content}
    </div>
  ));
}
