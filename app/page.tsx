import { Suspense } from "react";
import { PlatformLogo } from "@/components/layout/platform-logo";
import { Notice } from "@/components/ui/notice";
import { Skeleton } from "@/components/ui/skeleton";
import { CardStudio } from "@/features/landing/card-studio";
import {
  GuestHeaderActions,
  GuestHeroAction,
  HeaderActions,
  HeroAction,
} from "@/features/landing/landing-actions";
import { loadThemes } from "@/features/themes/load-themes";
import { ThemesUnavailable } from "@/features/themes/themes-unavailable";
import { getPlatform } from "@/services/platform-service";

export default function LandingPage() {
  return (
    // The clip sits on the full-width wrapper so the card's glow fades out naturally.
    <div className="overflow-x-clip">
      <div className="mx-auto flex min-h-dvh max-w-7xl flex-col px-5 sm:px-8">
        <header className="flex items-center justify-between py-5">
          <PlatformLogo />
          <Suspense fallback={<GuestHeaderActions />}>
            <HeaderActions />
          </Suspense>
        </header>

        <MaintenanceNotice />
        <main className="grid flex-1 items-center gap-14 pt-8 pb-16 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div>
            <h1 className="text-5xl leading-[1.05] sm:text-6xl xl:text-7xl">
              A birthday present that opens in the browser
            </h1>
            <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-muted">
              Make a website for someone you love: their name, your photos, your words, and a surprise or two.
              Then send them the link.
            </p>
            <div className="mt-9">
              <Suspense fallback={<GuestHeroAction />}>
                <HeroAction />
              </Suspense>
            </div>
          </div>

          <Suspense fallback={<Skeleton className="mx-auto aspect-[4/5] w-full max-w-md rounded-panel" />}>
            <ThemeStudio />
          </Suspense>
        </main>
      </div>
    </div>
  );
}

async function MaintenanceNotice() {
  const { maintenance_mode, maintenance_message } = await getPlatform();
  return maintenance_mode && <Notice tone="error">{maintenance_message}</Notice>;
}

async function ThemeStudio() {
  const { themes, error } = await loadThemes();
  return themes ? <CardStudio themes={themes} /> : <ThemesUnavailable message={error} />;
}
