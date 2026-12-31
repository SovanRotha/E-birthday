"use client";

import { Switch } from "@/components/ui/switch";
import { TextArea } from "@/components/ui/text-area";
import { defaultText } from "@/features/birthday/defaults";
import { useEditor, useSection } from "../editor-context";
import { useEditorView } from "../editor-view";
import { editSection } from "../edits";
import { PaneGroup } from "../pane";
import { typedOrNull } from "../schemas";
import { PartPane } from "./part-pane";
import { ReceivedWishes } from "./received-wishes";

export function WishesSettings() {
  const { website, edit } = useEditor();
  const { item } = useEditorView();
  const { content } = useSection("wishes");
  const save = (change: Partial<typeof content>) =>
    edit(editSection("wishes", "content", { ...content, ...change }));

  return (
    <PartPane type="wishes">
      <div>
        <Switch label="Take new wishes" checked={content.is_open} onChange={(is_open) => save({ is_open })} />
        <p className="mt-1 text-sm text-muted">When this is off, the wishes you approved stay on the page.</p>
      </div>
      {content.is_open && (
        <TextArea
          label="Text above the form"
          rows={2}
          maxLength={200}
          value={content.prompt ?? ""}
          placeholder={defaultText.wishPrompt(website.birthday_person_name)}
          onChange={(event) => save({ prompt: typedOrNull(event.target.value) })}
        />
      )}
      <PaneGroup title="Wishes you received">
        {/* Loaded whenever this part is opened, so it is up to date. */}
        {item === "wishes" && <ReceivedWishes />}
      </PaneGroup>
    </PartPane>
  );
}
