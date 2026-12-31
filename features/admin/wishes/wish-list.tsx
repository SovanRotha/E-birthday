"use client";

import { WishItem } from "@/features/wishes/wish-item";
import type { WishRow } from "@/types/admin";
import { listStyles } from "../row-styles";
import { useAdminAction } from "../use-admin-action";

/** Wishes of every website. Owners see their own in the editor. */
export function WishList({ wishes }: { wishes: WishRow[] }) {
  const { run } = useAdminAction();

  return (
    <ul className={listStyles}>
      {wishes.map((wish) => (
        <WishItem
          key={wish.id}
          wish={wish}
          recipient={`to ${wish.website.birthday_person_name}, `}
          run={(action, done) => run(action, { done })}
        />
      ))}
    </ul>
  );
}
