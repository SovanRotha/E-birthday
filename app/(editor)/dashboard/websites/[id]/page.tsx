import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { loadThemes } from "@/features/themes/load-themes";
import { ThemesUnavailable } from "@/features/themes/themes-unavailable";
import { WebsiteEditor } from "@/features/websites/website-editor";
import { requireUser } from "@/lib/auth";
import { getWebsite } from "@/services/website-list-service";

export const metadata: Metadata = { title: "Edit website" };

export default function EditWebsitePage({ params }: PageProps<"/dashboard/websites/[id]">) {
  return (
    <Suspense fallback={<Skeleton className="h-dvh" />}>
      <EditWebsite params={params} />
    </Suspense>
  );
}

async function EditWebsite({ params }: Pick<PageProps<"/dashboard/websites/[id]">, "params">) {
  await requireUser();
  const { id } = await params;
  const [website, { themes, error }] = await Promise.all([getWebsite(id), loadThemes()]);
  if (!website) notFound();

  if (!themes) {
    return (
      <main className="mx-auto max-w-2xl px-5 py-20">
        <ThemesUnavailable message={error} />
      </main>
    );
  }
  return <WebsiteEditor website={website} themes={themes} />;
}
