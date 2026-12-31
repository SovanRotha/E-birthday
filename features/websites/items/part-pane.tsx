"use client";

import { ArrowDown, ArrowUp, Plus, X } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";
import { defaultText } from "@/features/birthday/defaults";
import type { SectionType } from "@/types/website";
import { useEditor, useSection } from "../editor-context";
import { editSection } from "../edits";
import { Pane } from "../pane";
import { parts, whatIsMissing } from "../parts";
import { typedOrNull } from "../schemas";
import { useSections } from "../use-sections";

/** What every section shares: its heading, its place on the page, and whether it is there at all. */
export function PartPane({ type, children }: { type: SectionType; children?: ReactNode }) {
  const { website, edit } = useEditor();
  const { title } = useSection(type);
  const { shown, move, add, remove } = useSections();
  const { name, text } = parts[type];
  const place = shown.indexOf(type);
  const missing = whatIsMissing(type, website);

  return (
    <Pane title={name} text={text}>
      {place < 0 ? (
        <div className="space-y-3 rounded-xl border border-dashed border-outline p-4 text-sm text-muted">
          <p>Not on the page. What you put in it is kept.</p>
          <Button variant="secondary" onClick={() => add(type)}>
            <Plus aria-hidden className="size-4" />
            Add to the page
          </Button>
        </div>
      ) : (
        missing && (
          <p className="rounded-xl border border-gold/50 bg-gold/5 p-4 text-sm">
            {missing}. Until then, visitors don&apos;t see this section.
          </p>
        )
      )}
      <TextField
        label="Heading"
        value={title ?? ""}
        maxLength={200}
        autoComplete="off"
        placeholder={defaultText.sectionTitles[type]}
        onChange={(event) => edit(editSection(type, "title", typedOrNull(event.target.value)))}
      />
      {children}
      {place >= 0 && (
        <div className="flex flex-wrap gap-x-1 border-t border-line pt-3">
          <Button variant="ghost" disabled={place === 0} onClick={() => move(type, -1)}>
            <ArrowUp aria-hidden className="size-4" />
            Move up
          </Button>
          <Button variant="ghost" disabled={place === shown.length - 1} onClick={() => move(type, 1)}>
            <ArrowDown aria-hidden className="size-4" />
            Move down
          </Button>
          <Button variant="ghost" onClick={() => remove(type)}>
            <X aria-hidden className="size-4" />
            Remove from the page
          </Button>
        </div>
      )}
    </Pane>
  );
}
