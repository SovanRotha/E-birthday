import "server-only";

import { cache } from "react";
import { ApiError } from "@/lib/api/error";
import { publicGet, sessionGet } from "@/lib/api/server";
import type { ApiData } from "@/types/api";
import type { BirthdayPage } from "@/types/website";

async function nullIfMissing(request: Promise<ApiData<BirthdayPage>>): Promise<BirthdayPage | null> {
  try {
    return (await request).data;
  } catch (error) {
    if (error instanceof ApiError && (error.status === 404 || error.status === 403)) return null;
    throw error;
  }
}

/** A published page. Never cached, so unpublishing takes effect at once. */
export const getPublishedPage = cache((slug: string) =>
  nullIfMissing(publicGet(`/api/public/birthday/${encodeURIComponent(slug)}`)),
);

/** During maintenance the API answers 503 with the message for visitors. */
export const isMaintenance = (error: unknown): error is ApiError =>
  error instanceof ApiError && error.status === 503;

/** The same page for its owner, published or not. */
export const getPagePreview = cache((id: string) =>
  nullIfMissing(sessionGet(`/api/birthday-websites/${encodeURIComponent(id)}/preview`)),
);
