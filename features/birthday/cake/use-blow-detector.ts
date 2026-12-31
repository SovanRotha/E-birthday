"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/** Loudness (root mean square) that only breath close to the microphone reaches. */
const BLOW_LEVEL = 0.09;

type Status = "idle" | "asking" | "listening" | "blocked";

/**
 * Listens for blowing. Sound is measured in the browser as it arrives and is
 * never recorded or sent anywhere.
 */
export function useBlowDetector(onBlowing: (blowing: boolean) => void) {
  const [status, setStatus] = useState<Status>("idle");
  const cleanup = useRef<(() => void) | null>(null);

  const stop = useCallback(() => {
    cleanup.current?.();
    cleanup.current = null;
    setStatus((current) => (current === "blocked" ? current : "idle"));
  }, []);

  useEffect(() => stop, [stop]);

  const listen = useCallback(async () => {
    setStatus("asking");

    let cancelled = false;
    cleanup.current = () => {
      cancelled = true;
    };

    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        // These filters exist to remove exactly the noise we want to hear.
        audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
      });
    } catch {
      if (!cancelled) setStatus("blocked");
      return;
    }

    const release = () => stream.getTracks().forEach((track) => track.stop());
    if (cancelled) return release();

    const context = new AudioContext();
    const analyser = context.createAnalyser();
    analyser.fftSize = 1024;
    context.createMediaStreamSource(stream).connect(analyser);
    const samples = new Float32Array(analyser.fftSize);
    let blowing = false;

    const timer = window.setInterval(() => {
      analyser.getFloatTimeDomainData(samples);
      const level = Math.sqrt(samples.reduce((sum, sample) => sum + sample * sample, 0) / samples.length);
      if (level > BLOW_LEVEL !== blowing) {
        blowing = !blowing;
        onBlowing(blowing);
      }
    }, 60);

    cleanup.current = () => {
      window.clearInterval(timer);
      release();
      void context.close();
    };
    setStatus("listening");
  }, [onBlowing]);

  return { status, listen, stop };
}
