import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { AdminHeading } from "@/features/admin/admin-heading";
import { ThemeForm } from "@/features/admin/themes/theme-form";
import { requireStaff } from "@/lib/auth";
import { getTheme, listThemes } from "@/services/admin-data";

export const metadata: Metadata = { title: "New theme" };

export default function NewThemePage({ searchParams }: PageProps<"/admin/themes/new">) {
  return (
    <>
      <Link
        href="/admin/themes"
        className="mb-4 inline-flex min-h-11 items-center gap-2 text-sm text-muted hover:text-white"
      >
        <ArrowLeft aria-hidden className="size-4" />
        All themes
      </Link>
      <AdminHeading title="New theme" />
      <Suspense fallback={<Skeleton className="h-[40rem] rounded-panel" />}>
        <NewTheme searchParams={searchParams} />
      </Suspense>
    </>
  );
}

/** Always starts from an existing theme, the default unless one was picked: a blank one would be unreadable. */
async function NewTheme({ searchParams }: Pick<PageProps<"/admin/themes/new">, "searchParams">) {
  await requireStaff("manage_themes");
  const { from } = await searchParams;
  const picked = typeof from === "string" ? await getTheme(from) : null;
  const start = picked ?? (await listThemes())[0];

  return <ThemeForm key={start.id} start={start.configuration} />;
}
