import type { Metadata } from "next";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { loadThemes } from "@/features/themes/load-themes";
import { ThemesUnavailable } from "@/features/themes/themes-unavailable";
import { CreateWebsiteForm } from "@/features/websites/create-website-form";
import { requireUser } from "@/lib/auth";

export const metadata: Metadata = { title: "New birthday website" };

export default function NewWebsitePage() {
  return (
    <>
      <h1 className="mb-10 text-4xl leading-tight">New birthday website</h1>
      <Suspense fallback={<Skeleton className="h-96 rounded-panel" />}>
        <NewWebsite />
      </Suspense>
    </>
  );
}

async function NewWebsite() {
  await requireUser();
  const { themes, error } = await loadThemes();
  return themes ? <CreateWebsiteForm themes={themes} /> : <ThemesUnavailable message={error} />;
}
