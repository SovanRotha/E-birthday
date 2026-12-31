import type { Metadata } from "next";
import { PreviewFrame } from "@/features/websites/preview/preview-frame";

export const metadata: Metadata = { title: "Live preview", robots: { index: false } };

/** Loaded by the editor in an iframe, so phone and computer layouts respond to its width. Empty on its own. */
export default function PreviewFramePage() {
  return <PreviewFrame />;
}
