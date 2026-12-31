"use client";

import { type RefObject, useCallback, useEffect, useRef, useState } from "react";
import { useSessionSetting } from "@/hooks/use-session-setting";
import type { PageMusic } from "@/types/website";

export interface Music {
  /** Whether the visitor wants music. Remembered until the tab closes. */
  wanted: boolean;
  playing: boolean;
  volume: number;
  setWanted: (wanted: boolean) => void;
  setPlaying: (playing: boolean) => void;
  setVolume: (volume: number) => void;
  /** Must run inside a click: browsers refuse sound before one. */
  play: () => void;
  pause: () => void;
  /** Goes quiet for a moment, such as while the microphone listens. */
  hold: () => void;
  release: () => void;
}

/** Controls the <audio> element that the caller renders and passes in. */
export function useMusic(music: PageMusic | null, audioRef: RefObject<HTMLAudioElement | null>): Music {
  const heldRef = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [storedWanted, storeWanted] = useSessionSetting("e-birthday:music");
  const [storedVolume, storeVolume] = useSessionSetting("e-birthday:volume");
  const wanted = storedWanted === null ? (music?.autoplay_enabled ?? false) : storedWanted === "on";
  const volume = storedVolume === null ? 0.6 : Number(storedVolume);

  const setWanted = useCallback((next: boolean) => storeWanted(next ? "on" : "off"), [storeWanted]);

  // Next.js keeps recent pages alive in the background; their music must not play on.
  useEffect(() => {
    const audio = audioRef.current;
    return () => audio?.pause();
  }, [audioRef]);

  const start = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
    // Rejected when the file cannot load; the button then simply stays on "play".
    audio.play().catch(() => setPlaying(false));
  }, [audioRef, volume]);

  const play = useCallback(() => {
    setWanted(true);
    start();
  }, [setWanted, start]);

  const pause = useCallback(() => {
    setWanted(false);
    audioRef.current?.pause();
  }, [audioRef, setWanted]);

  const setVolume = useCallback(
    (next: number) => {
      storeVolume(String(next));
      if (audioRef.current) audioRef.current.volume = next;
    },
    [audioRef, storeVolume],
  );

  const hold = useCallback(() => {
    heldRef.current = !(audioRef.current?.paused ?? true);
    audioRef.current?.pause();
  }, [audioRef]);

  const release = useCallback(() => {
    if (heldRef.current) start();
    heldRef.current = false;
  }, [start]);

  return { wanted, playing, volume, setWanted, setPlaying, setVolume, play, pause, hold, release };
}
