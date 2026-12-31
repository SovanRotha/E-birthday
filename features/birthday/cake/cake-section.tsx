"use client";

import { Mic, Wind } from "lucide-react";
import { useCallback, useEffect } from "react";
import { useHydrated } from "@/hooks/use-hydrated";
import type { PageContent } from "@/types/website";
import { useCelebrate } from "../confetti";
import { defaultText } from "../defaults";
import { usePage } from "../page-context";
import { Section } from "../section";
import { ThemeButton } from "../theme-button";
import { CakeArt } from "./cake-art";
import { useBlowDetector } from "./use-blow-detector";
import { useCandles } from "./use-candles";

interface CakeSectionProps {
  title: string | null;
  content: PageContent["cake"];
}

export function CakeSection({ title, content }: CakeSectionProps) {
  const { hold, release } = usePage().music;
  const celebrate = useCelebrate();
  const cake = useCandles(content.candles, celebrate);
  const { setBlowing, allOut } = cake;
  const microphone = useBlowDetector(setBlowing);
  const { stop } = microphone;
  const canListen = useHydrated() && Boolean(navigator.mediaDevices);

  const stopListening = useCallback(() => {
    stop();
    release();
  }, [release, stop]);

  useEffect(() => {
    if (allOut) stopListening();
  }, [allOut, stopListening]);

  const message = allOut
    ? (content.wish_message ?? defaultText.wishMessage)
    : cake.canBlow
      ? "Close your eyes, make a wish, and blow."
      : "Tap each candle to light it.";

  return (
    <Section title={title ?? defaultText.sectionTitles.cake}>
      <div className="mx-auto max-w-lg text-center">
        <CakeArt
          design={content.design}
          candles={cake.candles}
          blowing={cake.isBlowing}
          onLight={cake.light}
          className="w-full"
        />
        <p
          aria-live="polite"
          className={
            allOut
              ? "mt-6 font-t-script text-[clamp(1.8rem,7vw,2.75rem)] leading-tight text-t-primary"
              : "mt-6 text-lg text-t-muted"
          }
        >
          {message}
        </p>

        <div className="mt-6 flex min-h-12 flex-wrap items-center justify-center gap-3">
          {!cake.canBlow && (
            <ThemeButton onClick={cake.lightAll}>
              {allOut ? "Light them again" : "Light all the candles"}
            </ThemeButton>
          )}
          {cake.canBlow && (
            <>
              <ThemeButton
                className="touch-none"
                onPointerDown={(event) => {
                  event.currentTarget.setPointerCapture(event.pointerId);
                  setBlowing(true);
                }}
                onPointerUp={() => setBlowing(false)}
                onPointerCancel={() => setBlowing(false)}
                onContextMenu={(event) => event.preventDefault()}
                onKeyDown={(event) => (event.key === " " || event.key === "Enter") && setBlowing(true)}
                onKeyUp={() => setBlowing(false)}
                onBlur={() => setBlowing(false)}
              >
                <Wind aria-hidden className="size-5" />
                Hold to blow
              </ThemeButton>
              {canListen && microphone.status !== "blocked" && (
                <ThemeButton
                  quiet
                  disabled={microphone.status === "asking"}
                  onClick={() => {
                    if (microphone.status === "listening") return stopListening();
                    hold();
                    void microphone.listen();
                  }}
                >
                  <Mic aria-hidden className="size-5" />
                  {microphone.status === "listening" ? "Listening… blow now" : "Blow for real"}
                </ThemeButton>
              )}
            </>
          )}
        </div>
        {cake.canBlow && canListen && (
          <p className="mt-4 text-sm text-t-muted">
            {microphone.status === "blocked"
              ? "The microphone isn't available, so hold the button instead."
              : "Blowing for real uses your microphone. Nothing is recorded."}
          </p>
        )}
      </div>
    </Section>
  );
}
