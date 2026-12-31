import { Plus } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { buttonStyles } from "@/components/ui/button-styles";
import { AdminHeading } from "@/features/admin/admin-heading";
import { ListSkeleton } from "@/features/admin/list-skeleton";
import { ThemeTile } from "@/features/admin/themes/theme-tile";
import { requireStaff } from "@/lib/auth";
import { listThemes } from "@/services/admin-data";

export const metadata: Metadata = { title: "Themes" };

export default function ThemesPage() {
  return (
    <>
      <AdminHeading
        title="Themes"
        text="A change to a theme shows at once on every website that uses it."
        action={
          <Link href="/admin/themes/new" className={buttonStyles()}>
            <Plus aria-hidden className="size-4" />
            New theme
          </Link>
        }
      />
      <Suspense fallback={<ListSkeleton />}>
        <Themes />
      </Suspense>
    </>
  );
}

async function Themes() {
  await requireStaff("manage_themes");

  return (
    <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
      {(await listThemes()).map((theme) => (
        <ThemeTile key={theme.id} theme={theme} />
      ))}
    </ul>
  );
}
