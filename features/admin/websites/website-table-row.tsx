"use client";

import { Copy, Eye, Pencil, Trash2 } from "lucide-react";
import Link from "next/link";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { Select } from "@/components/ui/select";
import { usePlatform } from "@/components/layout/platform-provider";
import { adminService } from "@/services/admin-service";
import { websiteService } from "@/services/website-service";
import type { WebsiteRow, WebsiteStatus } from "@/types/admin";
import { Avatar } from "../avatar";
import { iconButton } from "../row-styles";
import { Time } from "../time";
import { useAdminAction } from "../use-admin-action";

const results: Record<WebsiteStatus, string> = {
  draft: "It's a draft now. The link no longer works.",
  published: "Published. The link works now.",
  archived: "Archived. It's offline, and its owner can't publish it again.",
};

/** One website with everything staff can do to it. The rest is in the editor. */
export function WebsiteTableRow({ website }: { website: WebsiteRow }) {
  const { pending, run } = useAdminAction();
  const { platform_name } = usePlatform();
  const { id, birthday_person_name: name, slug, status, owner } = website;

  return (
    <li
      aria-busy={pending || undefined}
      className="flex flex-wrap items-center gap-x-4 gap-y-3 px-4 py-4 sm:px-5"
    >
      <Avatar name={name} image={website.profile_image} />
      <div className="min-w-0 flex-1 basis-40">
        <Link href={`/dashboard/websites/${id}`} className="block truncate font-medium hover:text-blush">
          {name}
        </Link>
        <p className="truncate text-sm text-muted">/{slug}</p>
      </div>
      <div className="min-w-0 basis-full text-sm text-muted sm:basis-44">
        {owner && (
          <p className="truncate" title={owner.email}>
            by {owner.name}
          </p>
        )}
        <p>
          Changed <Time value={website.updated_at} />
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-1 max-sm:w-full">
        <Select
          aria-label={`Status of the website for ${name}`}
          value={status}
          disabled={pending}
          onChange={(event) => {
            const next = event.target.value as WebsiteStatus;
            void run(() => adminService.setWebsiteStatus(id, next), { done: results[next] });
          }}
          className="w-full sm:mr-2 sm:w-36"
        >
          <option value="draft">Draft</option>
          <option value="published">Published</option>
          <option value="archived">Archived</option>
        </Select>
        <div className="flex">
          <Link
            href={`/dashboard/websites/${id}`}
            aria-label={`Edit the website for ${name}`}
            className={iconButton}
          >
            <Pencil aria-hidden className="size-4" />
          </Link>
          <Link
            href={`/preview/${id}`}
            prefetch={false}
            aria-label={`Preview the website for ${name}`}
            className={iconButton}
          >
            <Eye aria-hidden className="size-4" />
          </Link>
          <button
            type="button"
            disabled={pending}
            aria-label={`Copy the website for ${name}`}
            title="Make a copy you own"
            onClick={() =>
              run(() => websiteService.duplicate(id), {
                done: "Copied. The copy is a draft that belongs to you.",
              })
            }
            className={iconButton}
          >
            <Copy aria-hidden className="size-4" />
          </button>
          <ConfirmButton
            label={`Delete the website for ${name}`}
            title={`Delete ${name}'s website?`}
            text={`It is deleted for ${owner?.name ?? "its owner"} and every visitor, with its photos, letter and gifts. This can't be undone. To only take it off ${platform_name}, archive it.`}
            confirm="Delete website"
            onConfirm={() => run(() => websiteService.remove(id), { done: "Website deleted." })}
            className={iconButton}
          >
            <Trash2 aria-hidden className="size-4" />
          </ConfirmButton>
        </div>
      </div>
    </li>
  );
}
