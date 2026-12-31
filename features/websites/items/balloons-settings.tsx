"use client";

import { TextField } from "@/components/ui/text-field";
import { defaultText } from "@/features/birthday/defaults";
import { useEditor, useSection } from "../editor-context";
import { editSection, sectionKey } from "../edits";
import { fieldSchemas, typedOrNull } from "../schemas";
import { useSavedText } from "../use-saved-text";
import { PartPane } from "./part-pane";

export function BalloonsSettings() {
  const { edit } = useEditor();
  const { content } = useSection("balloons");
  const { field } = useSavedText({
    key: sectionKey("balloons", "content"),
    value: content.message ?? "",
    schema: fieldSchemas.balloonMessage,
    save: (text) => edit(editSection("balloons", "content", { message: typedOrNull(text) })),
  });

  return (
    <PartPane type="balloons">
      <TextField
        label="Hidden message"
        hint="Up to 8 words."
        maxLength={80}
        autoComplete="off"
        placeholder={defaultText.balloonMessage}
        {...field}
      />
    </PartPane>
  );
}
