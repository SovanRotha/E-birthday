"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/** Plays one song at a time in a list. `playing` is the id of that song. */
export function useAudioPreview(onProblem: () => void) {
  const [playing, setPlaying] = useState<number | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // The page stays alive in the background after leaving it, so stop its sound.
  useEffect(() => () => audioRef.current?.pause(), []);

  const toggle = useCallback(
    (id: number, url: string) => {
      if (!audioRef.current) {
        audioRef.current = new Audio();
        audioRef.current.onpause = () => setPlaying(null);
        audioRef.current.onended = () => setPlaying(null);
      }

      const audio = audioRef.current;
      if (playing === id) return audio.pause();
      audio.src = url;
      audio.play().then(() => setPlaying(id), onProblem);
    },
    [onProblem, playing],
  );

  return { playing, toggle };
}
