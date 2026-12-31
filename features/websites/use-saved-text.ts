import { type ChangeEvent, useState } from "react";
import type { ZodType } from "zod";
import { useEditor } from "./editor-context";

interface SavedText {
  /** Names the field among everything that can be saved. */
  key: string;
  value: string;
  schema: ZodType<string>;
  save: (text: string) => void;
}

/** A text field that saves itself, except while it holds something that can't be saved. */
export function useSavedText({ key, value, schema, save }: SavedText) {
  const { setInvalid } = useEditor();
  const [rejected, setRejected] = useState<{ text: string; error: string } | null>(null);

  function setText(text: string) {
    const result = schema.safeParse(text);
    setInvalid(key, !result.success);
    if (result.success) {
      setRejected(null);
      save(text);
    } else {
      setRejected({ text, error: result.error.issues[0].message });
    }
  }

  return {
    setText,
    field: {
      value: rejected?.text ?? value,
      error: rejected?.error,
      onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setText(event.target.value),
    },
  };
}
