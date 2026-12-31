import type { PreviewItem } from "@/features/birthday/page-context";
import type { BirthdayPage } from "@/types/website";

/** What the editor and the preview inside its iframe tell each other. */
export interface PreviewState {
  page: BirthdayPage;
  platformName: string;
  selected: PreviewItem;
}

export type ToPreview = { kind: "e-birthday:show"; state: PreviewState };
export type FromPreview = { kind: "e-birthday:ready" } | { kind: "e-birthday:select"; item: PreviewItem };
