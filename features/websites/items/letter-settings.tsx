"use client";

import { Bold, Italic } from "lucide-react";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { ChoiceGroup } from "@/components/ui/choice-group";
import { TextArea } from "@/components/ui/text-area";
import { TextField } from "@/components/ui/text-field";
import { defaultText } from "@/features/birthday/defaults";
import type { SectionContent } from "@/types/website";
import { useEditor, useSection } from "../editor-context";
import { editSection } from "../edits";
import { typedOrNull } from "../schemas";
import { PartPane } from "./part-pane";

export function LetterSettings() {
  const { website, edit } = useEditor();
  const { content } = useSection("letter");
  const bodyRef = useRef<HTMLDivElement>(null);
  const save = (change: Partial<SectionContent["letter"]>) =>
    edit(editSection("letter", "content", { ...content, ...change }));

  /** Wraps the selected words in the marks that RichText understands. */
  function format(mark: "**" | "*") {
    const area = bodyRef.current?.querySelector("textarea");
    if (!area) return;
    const { selectionStart: start, selectionEnd: end, value } = area;
    const selected = value.slice(start, end) || "text";
    save({ body: value.slice(0, start) + mark + selected + mark + value.slice(end) });
    // Once the new text is in the field.
    requestAnimationFrame(() => {
      area.focus();
      area.setSelectionRange(start + mark.length, start + mark.length + selected.length);
    });
  }

  return (
    <PartPane type="letter">
      <TextField
        label="Opening line"
        autoComplete="off"
        maxLength={120}
        placeholder={defaultText.letterGreeting(website.birthday_person_name)}
        value={content.greeting ?? ""}
        onChange={(event) => save({ greeting: typedOrNull(event.target.value) })}
      />
      <div ref={bodyRef}>
        <TextArea
          label="Your letter"
          rows={10}
          maxLength={5000}
          value={content.body ?? ""}
          onChange={(event) => save({ body: typedOrNull(event.target.value) })}
        />
        <div className="mt-2 flex gap-1">
          <Button variant="ghost" onClick={() => format("**")}>
            <Bold aria-hidden className="size-4" />
            Bold
          </Button>
          <Button variant="ghost" onClick={() => format("*")}>
            <Italic aria-hidden className="size-4" />
            Italic
          </Button>
        </div>
      </div>
      <TextField
        label="Signature"
        autoComplete="off"
        maxLength={120}
        placeholder="With love, …"
        value={content.signature ?? ""}
        onChange={(event) => save({ signature: typedOrNull(event.target.value) })}
      />
      <ChoiceGroup
        label="Paper"
        value={content.style}
        onChange={(style) => save({ style })}
        options={[
          { value: "classic", label: "Cream" },
          { value: "airmail", label: "Airmail" },
          { value: "modern", label: "Theme colors" },
        ]}
      />
    </PartPane>
  );
}
