"use client";

import { Check, Trash2, X } from "lucide-react";
import { type ReactNode, useState } from "react";
import { Button } from "@/components/ui/button";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { Avatar } from "@/features/admin/avatar";
import { Badge } from "@/features/admin/badge";
import { iconButton } from "@/features/admin/row-styles";
import { Time } from "@/features/admin/time";
import { websiteService } from "@/services/website-service";
import type { WishRow } from "@/types/admin";

const badges = {
  pending: <Badge>Waiting</Badge>,
  approved: <Badge tone="gold">Approved</Badge>,
  rejected: <Badge tone="danger">Rejected</Badge>,
};

interface WishItemProps {
  wish: WishRow;
  /** Who it is for, where wishes of several websites are together. */
  recipient?: ReactNode;
  /** Runs the change, says how it went and loads the list again. */
  run: (action: () => Promise<unknown>, done: string) => Promise<boolean>;
}

/** A visitor's wish with everything needed to judge it. */
export function WishItem({ wish, recipient, run }: WishItemProps) {
  const [pending, setPending] = useState(false);

  async function moderate(status: "approved" | "rejected") {
    setPending(true);
    await run(() => websiteService.moderateWish(wish.id, status), `Wish ${status}.`);
    setPending(false);
  }

  return (
    <li className="flex flex-wrap gap-x-4 gap-y-3 px-4 py-5 sm:px-5">
      <Avatar name={wish.visitor_name} image={wish.visitor_image} />
      <div className="min-w-0 flex-1 basis-48">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="font-medium wrap-anywhere">{wish.visitor_name}</span>
          {badges[wish.status]}
        </p>
        <p className="text-sm text-muted">
          {recipient}
          <Time value={wish.created_at} />
        </p>
        <p className="mt-2 leading-relaxed wrap-anywhere whitespace-pre-line">{wish.message}</p>
      </div>
      <div className="flex items-start gap-2">
        {wish.status !== "approved" && (
          <Button
            variant="secondary"
            className="px-4"
            disabled={pending}
            onClick={() => moderate("approved")}
          >
            <Check aria-hidden className="size-4" />
            Approve
          </Button>
        )}
        {wish.status !== "rejected" && (
          <Button
            variant="secondary"
            className="px-4"
            disabled={pending}
            onClick={() => moderate("rejected")}
          >
            <X aria-hidden className="size-4" />
            Reject
          </Button>
        )}
        <ConfirmButton
          label={`Delete the wish from ${wish.visitor_name}`}
          title={`Delete the wish from ${wish.visitor_name}?`}
          text="To only hide it from visitors, reject it. Deleting can't be undone."
          confirm="Delete wish"
          onConfirm={() => run(() => websiteService.removeWish(wish.id), "Wish deleted.")}
          className={iconButton}
        >
          <Trash2 aria-hidden className="size-4" />
        </ConfirmButton>
      </div>
    </li>
  );
}
