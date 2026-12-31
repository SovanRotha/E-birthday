import "server-only";

import { createHash } from "node:crypto";
import type { BirthdayPage } from "@/types/website";

/** Address of a page's sharing picture. It changes with the picture, because other services keep copies. */
export function pageCardUrl({ slug, name, profile_image, theme }: BirthdayPage): string {
  const version = createHash("sha256")
    .update(JSON.stringify([name, profile_image, theme.palette, theme.background]))
    .digest("hex")
    .slice(0, 10);
  return `/birthday/${slug}/card?v=${version}`;
}
