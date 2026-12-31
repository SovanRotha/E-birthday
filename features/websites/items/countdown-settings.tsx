"use client";

import { Button } from "@/components/ui/button";
import { formatDay } from "@/lib/format-day";
import { useEditor } from "../editor-context";
import { useEditorView } from "../editor-view";
import { PartPane } from "./part-pane";

export function CountdownSettings() {
  const { website } = useEditor();
  const { openTool } = useEditorView();

  return (
    <PartPane type="countdown">
      <div className="space-y-3 text-sm text-muted">
        <p>
          Counting down to {formatDay(website.next_birthday)}, {website.timezone.replaceAll("_", " ")} time.
        </p>
        <Button variant="secondary" onClick={() => openTool("settings")}>
          Change the date
        </Button>
      </div>
    </PartPane>
  );
}
