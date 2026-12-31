"use client";

import {
  Cake,
  FolderOpen,
  LayoutDashboard,
  type LucideIcon,
  Menu,
  MessageSquareHeart,
  Music2,
  Palette,
  Settings,
  UsersRound,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { cn } from "@/lib/cn";
import type { Permission } from "@/types/user";

const links: ReadonlyArray<{ href: string; label: string; icon: LucideIcon; permission?: Permission }> = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/websites", label: "Websites", icon: Cake, permission: "manage_websites" },
  { href: "/admin/users", label: "Users", icon: UsersRound, permission: "manage_users" },
  { href: "/admin/wishes", label: "Wishes", icon: MessageSquareHeart, permission: "manage_wishes" },
  { href: "/admin/media", label: "Media", icon: FolderOpen, permission: "manage_media" },
  { href: "/admin/music", label: "Music", icon: Music2, permission: "manage_music" },
  { href: "/admin/themes", label: "Themes", icon: Palette, permission: "manage_themes" },
  { href: "/admin/settings", label: "Settings", icon: Settings, permission: "manage_settings" },
];

/** Only shows the areas a person may manage. On phones it folds behind a button. */
export function AdminNav({ permissions }: { permissions: Permission[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const allowed = links.filter(({ permission }) => !permission || permissions.includes(permission));
  const isCurrent = (href: string) =>
    href === "/admin" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
  const current = allowed.find(({ href }) => isCurrent(href));
  const Toggle = open ? X : Menu;

  return (
    <nav aria-label="Admin" className="lg:sticky lg:top-6 lg:self-start">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="flex min-h-12 w-full items-center gap-3 rounded-xl border border-line bg-dusk px-4 text-sm font-medium lg:hidden"
      >
        <Toggle aria-hidden className="size-4 text-blush" />
        {current?.label ?? "Menu"}
      </button>
      <ul
        className={cn(
          "gap-1 max-lg:mt-2 max-lg:rounded-xl max-lg:border max-lg:border-line max-lg:bg-dusk max-lg:p-2 lg:flex lg:flex-col",
          open ? "grid sm:grid-cols-2" : "hidden",
        )}
      >
        {allowed.map(({ href, label, icon: Icon }) => (
          <li key={href}>
            <Link
              href={href}
              onClick={() => setOpen(false)}
              aria-current={isCurrent(href) ? "page" : undefined}
              className={cn(
                "flex min-h-11 items-center gap-3 rounded-xl px-3.5 text-sm font-medium transition-colors",
                isCurrent(href) ? "bg-card text-white" : "text-muted hover:text-white",
              )}
            >
              <Icon aria-hidden className={cn("size-4 shrink-0", isCurrent(href) && "text-blush")} />
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
