"use client";

import { Cake, Palette, UserRound } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";

const links = [
  { href: "/dashboard", label: "Websites", icon: Cake },
  { href: "/dashboard/themes", label: "Themes", icon: Palette },
  { href: "/dashboard/profile", label: "Profile", icon: UserRound },
] as const;

export function DashboardNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Main" className="flex gap-1">
      {links.map(({ href, label, icon: Icon }) => {
        const current =
          pathname === href || (href === "/dashboard" && pathname.startsWith("/dashboard/websites"));
        return (
          <Link
            key={href}
            href={href}
            aria-current={current ? "page" : undefined}
            className={cn(
              "inline-flex min-h-11 items-center gap-2 rounded-full px-2.5 text-sm font-medium transition-colors sm:px-4",
              current ? "bg-card text-white" : "text-muted hover:text-white",
            )}
          >
            <Icon aria-hidden className="hidden size-4 sm:block" />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
