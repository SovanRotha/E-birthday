"use client";

import { Reorder, useDragControls } from "framer-motion";
import { GripVertical, Plus, X } from "lucide-react";
import type { ReactNode } from "react";
import type { PreviewItem } from "@/features/birthday/page-context";
import { cn } from "@/lib/cn";
import type { SectionType } from "@/types/website";
import { useEditor } from "../editor-context";
import { useEditorView } from "../editor-view";
import { Pane, PaneGroup } from "../pane";
import { parts, waitingWishes, whatIsMissing } from "../parts";
import { useSections } from "../use-sections";

const iconButton = "grid size-11 shrink-0 place-items-center rounded-lg text-muted hover:text-white";

/** What visitors scroll through, in order. Drag to move, click to edit. */
export function SectionsTool() {
  const { shown, hidden, reorder, add } = useSections();
  const { selectItem } = useEditorView();

  return (
    <Pane title="Sections" text="Drag to change the order. Click one to edit it.">
      <div className="space-y-2">
        {(["opening", "greeting"] as const).map((item) => (
          <Row key={item} item={item} className="pl-3" />
        ))}
        <Reorder.Group axis="y" as="ol" values={shown} onReorder={reorder} className="space-y-2">
          {shown.map((type, index) => (
            <SectionRow key={type} type={type} place={`${index + 1} of ${shown.length}`} />
          ))}
        </Reorder.Group>
      </div>

      {hidden.length > 0 && (
        <PaneGroup title="Add a section">
          <ul className="flex flex-wrap gap-2">
            {hidden.map((type) => (
              <li key={type}>
                <button
                  type="button"
                  aria-label={`Add ${parts[type].name}`}
                  onClick={() => {
                    add(type);
                    selectItem(type);
                  }}
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-dashed border-outline px-3.5 text-sm hover:border-blush hover:text-blush"
                >
                  <Plus aria-hidden className="size-4" />
                  {parts[type].name}
                </button>
              </li>
            ))}
          </ul>
        </PaneGroup>
      )}
    </Pane>
  );
}

function SectionRow({ type, place }: { type: SectionType; place: string }) {
  const controls = useDragControls();
  const { move, remove } = useSections();
  const { website } = useEditor();
  const { name } = parts[type];

  return (
    <Reorder.Item
      value={type}
      dragListener={false}
      dragControls={controls}
      whileDrag={{ scale: 1.03, zIndex: 1 }}
      className="relative"
    >
      <Row
        item={type}
        note={whatIsMissing(type, website) ?? (type === "wishes" ? waitingWishes(website) : null)}
        before={
          <button
            type="button"
            aria-label={`Move ${name}, ${place}. Use the up and down arrow keys.`}
            onPointerDown={(event) => controls.start(event)}
            onKeyDown={(event) => {
              if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
              event.preventDefault();
              move(type, event.key === "ArrowUp" ? -1 : 1);
            }}
            className={cn(iconButton, "w-9 cursor-grab touch-none active:cursor-grabbing")}
          >
            <GripVertical aria-hidden className="size-4" />
          </button>
        }
        after={
          <button
            type="button"
            aria-label={`Remove ${name}`}
            title="Remove from the page. What's in it is kept."
            onClick={() => remove(type)}
            className={iconButton}
          >
            <X aria-hidden className="size-4" />
          </button>
        }
      />
    </Reorder.Item>
  );
}

interface RowProps {
  item: PreviewItem;
  note?: string | null;
  before?: ReactNode;
  after?: ReactNode;
  className?: string;
}

function Row({ item, note, before, after, className }: RowProps) {
  const { item: selected, selectItem } = useEditorView();
  const { name, icon: Icon } = parts[item];

  return (
    <div
      className={cn(
        "flex items-center rounded-xl border transition-colors",
        item === selected ? "border-blush bg-card" : "border-line bg-night",
        className,
      )}
    >
      {before}
      <button
        type="button"
        aria-current={item === selected ? "true" : undefined}
        onClick={() => selectItem(item)}
        className="flex min-h-13 min-w-0 flex-1 items-center gap-3 text-left text-sm font-medium"
      >
        <Icon
          aria-hidden
          className={cn("size-4 shrink-0", item === selected ? "text-blush" : "text-muted")}
        />
        <span className="min-w-0">
          {name}
          {note && <span className="block text-xs font-normal text-gold">{note}</span>}
        </span>
      </button>
      {after}
    </div>
  );
}
