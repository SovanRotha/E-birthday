"use client";

import { Copy, Pencil, Star, Trash2 } from "lucide-react";
import Link from "next/link";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { Switch } from "@/components/ui/switch";
import { ThemeCard } from "@/features/themes/theme-card";
import { cn } from "@/lib/cn";
import { adminService } from "@/services/admin-service";
import type { ThemeRow } from "@/types/admin";
import { Badge } from "../badge";
import { iconButton } from "../row-styles";
import { useAdminAction } from "../use-admin-action";

export function ThemeTile({ theme }: { theme: ThemeRow }) {
  const { pending, run } = useAdminAction();
  const { id, name, is_active, is_default, websites_count } = theme;
  const change = (action: () => Promise<unknown>, done: string) => run(action, { done, cached: "themes" });

  return (
    <li className="min-w-0">
      <ThemeCard theme={theme} name="Sophea" className={cn(!is_active && "opacity-55")} />
      <div className="mt-4 flex items-center justify-between gap-3">
        <h2 className="truncate text-xl">{name}</h2>
        {is_default && <Badge tone="gold">Default</Badge>}
      </div>
      <p className="text-sm text-muted">
        On {websites_count} {websites_count === 1 ? "website" : "websites"}
      </p>
      <div className="mt-1 flex flex-wrap items-center justify-between gap-x-2">
        <Switch
          label={is_active ? "Active" : "Inactive"}
          name={`${name} can be chosen`}
          checked={is_active}
          disabled={pending || is_default}
          onChange={(active) =>
            change(
              () => adminService.updateTheme(id, { is_active: active }),
              active ? `People can choose ${name}.` : `Nobody new can choose ${name}.`,
            )
          }
        />
        <div className="flex">
          {!is_default && (
            <button
              type="button"
              disabled={pending || !is_active}
              aria-label={`Make ${name} the default theme`}
              title={is_active ? "Make this the default" : "Activate it first"}
              onClick={() => change(() => adminService.makeDefaultTheme(id), `${name} is the default theme.`)}
              className={iconButton}
            >
              <Star aria-hidden className="size-4" />
            </button>
          )}
          <Link href={`/admin/themes/${id}`} aria-label={`Edit ${name}`} className={iconButton}>
            <Pencil aria-hidden className="size-4" />
          </Link>
          <Link
            href={`/admin/themes/new?from=${id}`}
            aria-label={`Start a new theme from ${name}`}
            title="Start a new theme from this one"
            className={iconButton}
          >
            <Copy aria-hidden className="size-4" />
          </Link>
          {!is_default && websites_count === 0 && (
            <ConfirmButton
              label={`Delete ${name}`}
              title={`Delete ${name}?`}
              text="No website uses it. This can't be undone."
              confirm="Delete theme"
              onConfirm={() => change(() => adminService.removeTheme(id), "Theme deleted.")}
              className={iconButton}
            >
              <Trash2 aria-hidden className="size-4" />
            </ConfirmButton>
          )}
        </div>
      </div>
    </li>
  );
}
