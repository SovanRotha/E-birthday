"use client";

import { type MouseEvent, useEffect, useRef, useState } from "react";
import { BirthdayExperience } from "@/features/birthday/birthday-experience";
import type { PreviewItem } from "@/features/birthday/page-context";
import type { FromPreview, PreviewState, ToPreview } from "./messages";

const tellEditor = (message: FromPreview) => window.parent.postMessage(message, window.location.origin);

/** Scrolls to a part of the page. False when it isn't there, such as a gallery without photos. */
function reveal(item: PreviewItem, behavior: ScrollBehavior): boolean {
  const part = document.querySelector(`[data-item="${item}"]`);
  // The greeting fills the screen; its words matter more than its top edge.
  const words = item === "greeting" && part?.querySelector("h1");
  if (words) words.scrollIntoView({ behavior, block: "center" });
  else part?.scrollIntoView({ behavior });
  return Boolean(part);
}

/** The birthday page inside the editor. Shows whatever the editor sends, saved or not. */
export function PreviewFrame() {
  const [state, setState] = useState<PreviewState | null>(null);
  const shownItem = useRef<PreviewItem | null>(null);

  useEffect(() => {
    function receive(event: MessageEvent<ToPreview>) {
      if (event.source !== window.parent || event.origin !== window.location.origin) return;
      if (event.data.kind === "e-birthday:show") setState(event.data.state);
    }
    window.addEventListener("message", receive);
    tellEditor({ kind: "e-birthday:ready" });
    return () => window.removeEventListener("message", receive);
  }, []);

  // Selected in the editor: bring it into view, or wait until it has something to show.
  // Selected here: it already is.
  useEffect(() => {
    if (!state || state.selected === shownItem.current) return;
    if (reveal(state.selected, "smooth") || state.selected === "opening") shownItem.current = state.selected;
  }, [state]);

  // On small screens the settings take half the height; keep what they are about in sight.
  useEffect(() => {
    const keepInSight = () => shownItem.current && reveal(shownItem.current, "instant");
    window.addEventListener("resize", keepInSight);
    return () => window.removeEventListener("resize", keepInSight);
  }, []);

  function choose(event: MouseEvent) {
    const target = event.target as HTMLElement;
    // Links would leave the preview. Those that open a new tab, such as gifts, may work.
    if (target.closest("a:not([target=_blank])")) event.preventDefault();

    const item = target.closest<HTMLElement>("[data-item]")?.dataset.item as PreviewItem | undefined;
    if (!item) return;
    shownItem.current = item;
    tellEditor({ kind: "e-birthday:select", item });
  }

  if (!state) return null;
  const opening = state.selected === "opening";

  return (
    <div onClickCapture={choose}>
      <style>{`
        html { scrollbar-width: thin; }
        [data-item] { position: relative; }
        [data-item="${state.selected}"]::after {
          content: ""; position: absolute; inset: 0; z-index: 20; pointer-events: none;
          border: 3px solid #e9a6b7; outline: 2px solid #0d0d12; outline-offset: -5px;
        }`}</style>
      <BirthdayExperience
        key={opening ? "opening" : "page"}
        page={state.page}
        platformName={state.platformName}
        isPreview
        editing={state.selected}
      />
    </div>
  );
}
