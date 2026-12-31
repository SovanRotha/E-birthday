"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { formatDay } from "@/lib/format-day";
import { swapped } from "@/lib/swapped";
import { websiteService } from "@/services/website-service";
import { useEditor } from "../editor-context";
import { ItemRow } from "./item-row";
import { MemoryForm } from "./memory-form";
import { PartPane } from "./part-pane";

export function StorySettings() {
  const { website, change } = useEditor();
  const [editing, setEditing] = useState<number | "new" | null>(null);
  const close = () => setEditing(null);
  const { memories } = website;

  /** Undefined past either end, where there is nothing to swap with. */
  function mover(index: number, step: 1 | -1) {
    if (!memories[index + step]) return;
    const order = swapped(memories, index, index + step);
    return () =>
      void change(
        () =>
          websiteService.orderMemories(
            website.id,
            order.map(({ id }) => id),
          ),
        "Order saved.",
        (current) => ({ ...current, memories: order }),
      );
  }

  return (
    <PartPane type="timeline">
      <ul className="space-y-3">
        {memories.map((memory, index) =>
          editing === memory.id ? (
            <li key={memory.id}>
              <MemoryForm memory={memory} onDone={close} />
            </li>
          ) : (
            <ItemRow
              key={memory.id}
              title={memory.title}
              detail={memory.event_date ? formatDay(memory.event_date) : "No date"}
              image={memory.image_url}
              onEarlier={mover(index, -1)}
              onLater={mover(index, 1)}
              onEdit={() => setEditing(memory.id)}
              deletion={{
                text: "The memory and its photo are removed. This can't be undone.",
                confirm: "Delete memory",
              }}
              onDelete={() => change(() => websiteService.removeMemory(memory.id), "Memory deleted.")}
            />
          ),
        )}
      </ul>
      <div>
        {editing === "new" ? (
          <MemoryForm onDone={close} />
        ) : (
          <Button onClick={() => setEditing("new")}>
            <Plus aria-hidden className="size-4" />
            Add a memory
          </Button>
        )}
      </div>
    </PartPane>
  );
}
