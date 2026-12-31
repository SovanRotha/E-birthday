import { ArrowDown, ArrowUp, Pencil, Trash2 } from "lucide-react";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { RemoteImage } from "@/components/ui/remote-image";
import { cn } from "@/lib/cn";

interface ItemRowProps {
  title: string;
  detail: string;
  image?: string | null;
  /** Moves it one place. Left out at either end, and when the order is fixed. */
  onEarlier?: () => void;
  onLater?: () => void;
  onEdit: () => void;
  /** Wording of the question asked before deleting. */
  deletion: { text: string; confirm: string };
  onDelete: () => Promise<boolean>;
}

const iconButton =
  "grid size-11 place-items-center rounded-lg text-muted hover:text-white disabled:opacity-30 disabled:hover:text-muted";

/** A gift, memory or video in its panel's list. */
export function ItemRow({
  title,
  detail,
  image,
  onEarlier,
  onLater,
  onEdit,
  deletion,
  onDelete,
}: ItemRowProps) {
  const movable = Boolean(onEarlier || onLater);

  return (
    <li className="flex flex-wrap items-center justify-end gap-x-4 rounded-xl border border-line bg-night py-2 pr-2 pl-3">
      {image && (
        <div className="relative size-14 shrink-0 overflow-hidden rounded-lg">
          <RemoteImage src={image} alt="" fill sizes="3.5rem" className="object-cover" />
        </div>
      )}
      <div className={cn("min-w-0 flex-1 pl-2", movable && "basis-40")}>
        <p className="truncate font-medium">{title}</p>
        <p className="text-sm text-muted">{detail}</p>
      </div>
      <div className="flex shrink-0">
        {movable && (
          <>
            <button
              type="button"
              aria-label={`Move ${title} earlier`}
              disabled={!onEarlier}
              onClick={onEarlier}
              className={iconButton}
            >
              <ArrowUp aria-hidden className="size-4" />
            </button>
            <button
              type="button"
              aria-label={`Move ${title} later`}
              disabled={!onLater}
              onClick={onLater}
              className={iconButton}
            >
              <ArrowDown aria-hidden className="size-4" />
            </button>
          </>
        )}
        <button type="button" aria-label={`Edit ${title}`} onClick={onEdit} className={iconButton}>
          <Pencil aria-hidden className="size-4" />
        </button>
        <ConfirmButton
          label={`Delete ${title}`}
          title={`Delete "${title}"?`}
          text={deletion.text}
          confirm={deletion.confirm}
          onConfirm={onDelete}
          className={iconButton}
        >
          <Trash2 aria-hidden className="size-4" />
        </ConfirmButton>
      </div>
    </li>
  );
}
