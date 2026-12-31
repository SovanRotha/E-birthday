import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { AdminHeading } from "@/features/admin/admin-heading";
import { ThemeForm } from "@/features/admin/themes/theme-form";
import { requireStaff } from "@/lib/auth";
import { getTheme } from "@/services/admin-data";

export const metadata: Metadata = { title: "Edit theme" };

export default function EditThemePage({ params }: PageProps<"/admin/themes/[id]">) {
  return (
    <>
      <Link
        href="/admin/themes"
        className="mb-4 inline-flex min-h-11 items-center gap-2 text-sm text-muted hover:text-white"
      >
        <ArrowLeft aria-hidden className="size-4" />
        All themes
      </Link>
      <Suspense fallback={<Skeleton className="h-[40rem] rounded-panel" />}>
        <EditTheme params={params} />
      </Suspense>
    </>
  );
}

async function EditTheme({ params }: Pick<PageProps<"/admin/themes/[id]">, "params">) {
  await requireStaff("manage_themes");
  const theme = await getTheme((await params).id);
  if (!theme) notFound();

  const { websites_count: count } = theme;
  return (
    <>
      <AdminHeading
        title={theme.name}
        text={
          count > 0
            ? `Saving changes the look of ${count} ${count === 1 ? "website" : "websites"} at once.`
            : "No website uses this theme yet."
        }
      />
      <ThemeForm theme={theme} start={theme.configuration} />
    </>
  );
}
