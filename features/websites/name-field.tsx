"use client";

import { TextField } from "@/components/ui/text-field";
import { useEditor } from "./editor-context";
import { editField, fieldKey } from "./edits";
import { fieldSchemas } from "./schemas";
import { useSavedText } from "./use-saved-text";

/** Who the website is for. */
export function NameField() {
  const { website, edit } = useEditor();
  const { field } = useSavedText({
    key: fieldKey("birthday_person_name"),
    value: website.birthday_person_name,
    schema: fieldSchemas.name,
    save: (name) => edit(editField("birthday_person_name", name)),
  });
  return <TextField label="Name" autoComplete="off" {...field} />;
}
