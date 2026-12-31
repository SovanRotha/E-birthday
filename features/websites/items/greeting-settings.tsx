"use client";

import { TextArea } from "@/components/ui/text-area";
import { TextField } from "@/components/ui/text-field";
import { defaultText } from "@/features/birthday/defaults";
import { useEditor } from "../editor-context";
import { editField } from "../edits";
import { NameField } from "../name-field";
import { Pane } from "../pane";
import { parts } from "../parts";
import { typedOrNull } from "../schemas";
import { WebsitePhoto } from "../website-photo";

export function OpeningSettings() {
  return (
    <Pane title={parts.opening.name} text={parts.opening.text}>
      <NameField />
      <WebsitePhoto slot="cover" />
    </Pane>
  );
}

export function GreetingSettings() {
  const { website, edit } = useEditor();
  const { default_greeting, birthday_person_name: name } = website;

  return (
    <Pane title={parts.greeting.name} text={parts.greeting.text}>
      <TextField
        label="Greeting"
        autoComplete="off"
        maxLength={200}
        placeholder={default_greeting.title ?? defaultText.greetingTitle(name)}
        value={website.greeting_title ?? ""}
        onChange={(event) => edit(editField("greeting_title", typedOrNull(event.target.value)))}
      />
      <TextArea
        label="Message under the greeting"
        rows={5}
        maxLength={1000}
        placeholder={default_greeting.message ?? defaultText.greetingMessage}
        value={website.greeting_message ?? ""}
        onChange={(event) => edit(editField("greeting_message", typedOrNull(event.target.value)))}
      />
      <WebsitePhoto slot="profile" />
    </Pane>
  );
}
