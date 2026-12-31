"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { websiteService } from "@/services/website-service";
import type { GiftType } from "@/types/website";
import { useEditor } from "../editor-context";
import { GiftForm } from "./gift-form";
import { ItemRow } from "./item-row";
import { PartPane } from "./part-pane";

const contents: Record<GiftType, string> = {
  text: "A message",
  image: "A photo",
  video: "A video",
  link: "A link",
};

export function GiftsSettings() {
  const { website, change } = useEditor();
  const [editing, setEditing] = useState<number | "new" | null>(null);
  const close = () => setEditing(null);

  return (
    <PartPane type="gifts">
      <ul className="space-y-3">
        {website.gifts.map((gift) =>
          editing === gift.id ? (
            <li key={gift.id}>
              <GiftForm gift={gift} onDone={close} />
            </li>
          ) : (
            <ItemRow
              key={gift.id}
              title={gift.title}
              detail={contents[gift.gift_type]}
              image={gift.gift_type === "image" ? gift.media_url : null}
              onEdit={() => setEditing(gift.id)}
              deletion={{
                text: "The box and what's inside it are removed. This can't be undone.",
                confirm: "Delete gift",
              }}
              onDelete={() => change(() => websiteService.removeGift(gift.id), "Gift deleted.")}
            />
          ),
        )}
      </ul>
      <div>
        {editing === "new" ? (
          <GiftForm onDone={close} />
        ) : (
          <Button onClick={() => setEditing("new")}>
            <Plus aria-hidden className="size-4" />
            Add a gift
          </Button>
        )}
      </div>
    </PartPane>
  );
}
