"use client";

import { Images } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ChoiceGroup } from "@/components/ui/choice-group";
import { useEditor, useSection } from "../editor-context";
import { useEditorView } from "../editor-view";
import { editSection } from "../edits";
import { PartPane } from "./part-pane";

export function GallerySettings() {
  const { website, edit } = useEditor();
  const { openTool } = useEditorView();
  const { content } = useSection("gallery");

  return (
    <PartPane type="gallery">
      <ChoiceGroup
        label="Layout"
        value={content.layout}
        onChange={(layout) => edit(editSection("gallery", "content", { layout }))}
        options={[
          { value: "grid", label: "Even squares" },
          { value: "masonry", label: "Original shapes" },
          { value: "polaroid", label: "Polaroids" },
        ]}
      />
      <Button variant="secondary" onClick={() => openTool("media")}>
        <Images aria-hidden className="size-4" />
        {website.photos.length > 0 ? "Manage photos" : "Add photos"}
      </Button>
    </PartPane>
  );
}
