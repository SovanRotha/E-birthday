"use client";

import { Pause, Play, Volume2 } from "lucide-react";
import type { PageMusic } from "@/types/website";
import type { Music } from "./use-music";

/** Floating player. Appears once the surprise has been opened. */
export function MusicBar({ track, music }: { track: PageMusic; music: Music }) {
  return (
    <div
      title={track.title}
      className="fixed right-4 bottom-4 z-40 flex items-center gap-2 rounded-full border border-t-border bg-t-surface/90 py-1.5 pr-4 pl-1.5 text-t-text shadow-panel backdrop-blur-md"
    >
      <button
        type="button"
        onClick={music.playing ? music.pause : music.play}
        aria-label={music.playing ? "Pause music" : "Play music"}
        className="grid size-11 place-items-center rounded-full bg-t-primary text-t-on-primary"
      >
        {music.playing ? <Pause aria-hidden className="size-4" /> : <Play aria-hidden className="size-4" />}
      </button>
      <Equalizer active={music.playing} />
      <label className="hidden items-center gap-2 sm:flex">
        <Volume2 aria-hidden className="size-4 text-t-muted" />
        <span className="sr-only">Volume</span>
        <input
          type="range"
          min={0}
          max={1}
          step={0.05}
          value={music.volume}
          onChange={(event) => music.setVolume(Number(event.target.value))}
          className="h-11 w-20 accent-t-primary"
        />
      </label>
    </div>
  );
}

function Equalizer({ active }: { active: boolean }) {
  return (
    <span aria-hidden className="flex h-4 items-end gap-0.5">
      {[0.9, 1.3, 1.1].map((seconds) => (
        <span
          key={seconds}
          className="h-full w-1 origin-bottom rounded-full bg-t-primary"
          style={
            active
              ? { animation: `equalizer ${seconds}s ease-in-out infinite` }
              : { transform: "scaleY(0.25)" }
          }
        />
      ))}
    </span>
  );
}
