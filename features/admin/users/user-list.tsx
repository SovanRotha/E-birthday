import { ChevronRight } from "lucide-react";
import Link from "next/link";
import type { UserRow } from "@/types/admin";
import { Avatar } from "../avatar";
import { listStyles } from "../row-styles";
import { Time } from "../time";
import { UserBadges } from "./user-badges";

export function UserList({ users }: { users: UserRow[] }) {
  return (
    <ul className={listStyles}>
      {users.map((user) => (
        <li key={user.id}>
          <Link
            href={`/admin/users/${user.id}`}
            className="group flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-4 sm:px-5"
          >
            <Avatar name={user.name} />
            <span className="min-w-0 flex-1 basis-40">
              <span className="block truncate font-medium group-hover:text-blush">{user.name}</span>
              <span className="block truncate text-sm text-muted">{user.email}</span>
            </span>
            <UserBadges user={user} />
            <span className="text-sm text-muted max-sm:basis-full sm:w-44 sm:text-right">
              <span className="block">
                {user.websites_count} {user.websites_count === 1 ? "website" : "websites"}
              </span>
              Joined <Time value={user.created_at} />
            </span>
            <ChevronRight aria-hidden className="hidden size-4 text-muted sm:block" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
