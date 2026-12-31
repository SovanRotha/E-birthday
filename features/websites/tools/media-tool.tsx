"use client";

import { Pane, PaneGroup } from "../pane";
import { WebsitePhoto } from "../website-photo";
import { PhotoLibrary } from "./photo-library";

export function MediaTool() {
  return (
    <Pane
      title="Media"
      text="Photos for the greeting and the gallery. Gifts, memories and videos have their own sections."
    >
      <WebsitePhoto slot="profile" />
      <PaneGroup title="Gallery">
        <PhotoLibrary />
      </PaneGroup>
    </Pane>
  );
}
