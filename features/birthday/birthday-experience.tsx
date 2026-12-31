"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { themeVariables } from "@/features/themes/theme-style";
import type { BirthdayPage } from "@/types/website";
import { CelebrationProvider } from "./confetti";
import { HeroSection } from "./hero-section";
import { MusicBar } from "./music/music-bar";
import { useMusic } from "./music/use-music";
import { PageBackdrop } from "./page-backdrop";
import { PageProvider, type PreviewItem } from "./page-context";
import { PageSections, preloadSections } from "./page-sections";
import { SharePage } from "./share-page";
import { WelcomeScreen } from "./welcome-screen";

type Stage = "closed" | "opening" | "open";

interface BirthdayExperienceProps {
  page: BirthdayPage;
  platformName: string;
  /** For the owner's eyes: nothing can be sent or shared from it. */
  isPreview?: boolean;
  /** The part being worked on in the editor. Anything after the opening starts out opened. */
  editing?: PreviewItem;
}

/** The whole visit: a closed cover, the opening, then the birthday page. */
export function BirthdayExperience({
  page,
  platformName,
  isPreview = false,
  editing,
}: BirthdayExperienceProps) {
  const [stage, setStage] = useState<Stage>(editing && editing !== "opening" ? "open" : "closed");
  const audioRef = useRef<HTMLAudioElement>(null);
  const music = useMusic(page.music, audioRef);
  const { palette } = page.theme;
  const confetti = useMemo(
    () => [palette.primary, palette.secondary, palette.text, "#ffd76a"],
    [palette.primary, palette.secondary, palette.text],
  );

  const finishOpening = useCallback(() => setStage("open"), []);

  // While the cover is closed there is time to fetch what is behind it.
  useEffect(() => preloadSections(page.sections), [page.sections]);

  useEffect(() => {
    // The editor keeps the focus while it shows a preview.
    if (stage === "open" && !editing)
      document.getElementById("birthday-greeting")?.focus({ preventScroll: true });
  }, [stage, editing]);

  return (
    <PageProvider page={page} music={music} isPreview={isPreview} editing={editing}>
      <CelebrationProvider colors={confetti}>
        <div className="min-h-dvh overflow-x-clip font-t-body text-t-text" style={themeVariables(page.theme)}>
          <PageBackdrop theme={page.theme} />
          {page.music && (
            <audio
              ref={audioRef}
              src={page.music.url}
              loop
              preload="none"
              onPlay={() => music.setPlaying(true)}
              onPause={() => music.setPlaying(false)}
            />
          )}

          {stage !== "closed" && (
            <>
              <main>
                <div data-item="greeting">
                  <HeroSection />
                </div>
                <PageSections sections={page.sections} />
              </main>
              <footer className="px-5 pt-10 pb-28 text-center text-sm text-t-muted">
                {!isPreview && <SharePage />}
                Made with{" "}
                <Link href="/" className="underline underline-offset-4 outline-t-primary hover:text-t-text">
                  {platformName}
                </Link>
              </footer>
              {page.music && <MusicBar track={page.music} music={music} />}
            </>
          )}

          {stage !== "open" && (
            <WelcomeScreen
              opening={stage === "opening"}
              onOpen={() => {
                setStage("opening");
                if (music.wanted) music.play();
              }}
              onOpened={finishOpening}
            />
          )}
        </div>
      </CelebrationProvider>
    </PageProvider>
  );
}
