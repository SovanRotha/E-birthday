import type { Metadata } from "next";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { loadThemes } from "@/features/themes/load-themes";
import { ThemeGallery } from "@/features/themes/theme-gallery";
import { ThemesUnavailable } from "@/features/themes/themes-unavailable";
import { requireUser } from "@/lib/auth";

export const metadata: Metadata = { title: "Themes" };

export default function ThemesPage() {
  return (
    <>
      <h1 className="text-4xl leading-tight">Themes</h1>
      <p className="mt-3 mb-10 max-w-[60ch] text-muted">
        Open a card to see how each one feels. You choose a theme when you create a website, and can change it
        later.
      </p>
      <Suspense fallback={<Skeleton className="h-96 rounded-panel" />}>
        <Themes />
      </Suspense>
    </>
  );
}

async function Themes() {
  await requireUser();
  const { themes, error } = await loadThemes();
  return themes ? <ThemeGallery themes={themes} name="Sarah" /> : <ThemesUnavailable message={error} />;
}
