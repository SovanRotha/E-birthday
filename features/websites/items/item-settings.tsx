"use client";

import type { ReactNode } from "react";
import type { PreviewItem } from "@/features/birthday/page-context";
import { useEditorView } from "../editor-view";
import { BalloonsSettings } from "./balloons-settings";
import { CakeSettings } from "./cake-settings";
import { CountdownSettings } from "./countdown-settings";
import { GallerySettings } from "./gallery-settings";
import { GiftsSettings } from "./gifts-settings";
import { GreetingSettings, OpeningSettings } from "./greeting-settings";
import { LetterSettings } from "./letter-settings";
import { StorySettings } from "./story-settings";
import { VideosSettings } from "./videos-settings";
import { WishesSettings } from "./wishes-settings";

const settings: Record<PreviewItem, ReactNode> = {
  opening: <OpeningSettings />,
  greeting: <GreetingSettings />,
  countdown: <CountdownSettings />,
  cake: <CakeSettings />,
  gallery: <GallerySettings />,
  videos: <VideosSettings />,
  timeline: <StorySettings />,
  letter: <LetterSettings />,
  gifts: <GiftsSettings />,
  balloons: <BalloonsSettings />,
  wishes: <WishesSettings />,
};

/** The selected part's own settings. All stay mounted, so a half-written gift or memory is kept. */
export function ItemSettings() {
  const { item } = useEditorView();

  return Object.entries(settings).map(([id, content]) => (
    <div key={id} hidden={id !== item}>
      {content}
    </div>
  ));
}
