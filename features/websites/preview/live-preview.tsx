"use client";

import { Monitor, Smartphone } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { usePlatform } from "@/components/layout/platform-provider";
import { useHydrated } from "@/hooks/use-hydrated";
import { cn } from "@/lib/cn";
import { useEditor } from "../editor-context";
import { useEditorView } from "../editor-view";
import type { FromPreview, ToPreview } from "./messages";
import { toPage } from "./to-page";

type Device = "phone" | "computer";

const devices = [
  { id: "computer", label: "Computer", icon: Monitor, width: 1280 },
  { id: "phone", label: "Phone", icon: Smartphone, width: 390 },
] as const;

/** Phones are not endlessly tall, even when the space for the preview is. */
const PHONE_HEIGHT = 844;

/** The real page in an iframe of the chosen width, scaled down to fit. Updates with every keystroke. */
export function LivePreview() {
  const { website, configuration } = useEditor();
  const { item, side, selectItem, openSide } = useEditorView();
  const { platform_name: platformName } = usePlatform();
  const frameRef = useRef<HTMLIFrameElement>(null);
  const areaRef = useRef<HTMLDivElement>(null);
  const [area, setArea] = useState({ width: 0, height: 0 });
  const [chosen, setChosen] = useState<Device | null>(null);
  const listening = useHydrated();
  // Counts, because the frame can load more than once and then needs everything again.
  const [loads, setLoads] = useState(0);

  useEffect(() => {
    if (!areaRef.current) return;
    const observer = new ResizeObserver(([{ contentRect }]) =>
      setArea({ width: contentRect.width, height: contentRect.height }),
    );
    observer.observe(areaRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    function receive(event: MessageEvent<FromPreview>) {
      if (event.source !== frameRef.current?.contentWindow || event.origin !== window.location.origin) return;
      if (event.data.kind === "e-birthday:ready") setLoads((count) => count + 1);
      if (event.data.kind !== "e-birthday:select") return;
      // Playing with the selected part, such as lighting its candles, keeps the open settings.
      if (event.data.item === item) openSide(side);
      else selectItem(event.data.item);
    }
    window.addEventListener("message", receive);
    return () => window.removeEventListener("message", receive);
  }, [item, openSide, selectItem, side]);

  useEffect(() => {
    if (loads === 0) return;
    const message: ToPreview = {
      kind: "e-birthday:show",
      state: { page: toPage(website, configuration), platformName, selected: item },
    };
    frameRef.current?.contentWindow?.postMessage(message, window.location.origin);
  }, [configuration, item, loads, platformName, website]);

  const device = chosen ?? (area.width > 0 && area.width < 640 ? "phone" : "computer");
  const { width } = devices.find(({ id }) => id === device)!;
  const scale = Math.min(1, area.width / width);
  const height = area.height / (scale || 1);

  return (
    <main className="flex min-h-0 min-w-0 flex-1 flex-col bg-night max-lg:order-1">
      <div role="group" aria-label="Preview size" className="flex shrink-0 justify-center gap-1 py-1">
        {devices.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            aria-pressed={device === id}
            onClick={() => setChosen(id)}
            className={cn(
              "inline-flex min-h-11 items-center gap-2 rounded-lg px-4 text-sm transition-colors",
              device === id ? "text-white" : "text-muted hover:text-white",
            )}
          >
            <Icon aria-hidden className={cn("size-4", device === id && "text-blush")} />
            {label}
          </button>
        ))}
      </div>
      <div className="min-h-0 flex-1 sm:px-4 sm:pb-4">
        <div ref={areaRef} className="relative h-full overflow-hidden">
          {/* Only once this page listens, or it would miss that the frame is ready. */}
          {listening && (
            <iframe
              ref={frameRef}
              src="/preview/frame"
              title={`Live preview of ${website.birthday_person_name}'s website`}
              className="absolute top-0 left-1/2 origin-top rounded-xl border-0 bg-card max-sm:rounded-none"
              style={{
                width,
                height: device === "phone" ? Math.min(height, PHONE_HEIGHT) : height,
                transform: `translateX(-50%) scale(${scale})`,
              }}
            />
          )}
        </div>
      </div>
    </main>
  );
}
