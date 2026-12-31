import "server-only";

import { cache } from "react";
import { ApiError } from "@/lib/api/error";
import { sessionGet } from "@/lib/api/server";
import type { ApiData, ApiPage } from "@/types/api";
import type { Website, WebsiteSummary } from "@/types/website";

export const getMyWebsites = (page: number) =>
  sessionGet<ApiPage<WebsiteSummary>>(`/api/birthday-websites?page=${page}`);

/** Null when it does not exist or belongs to someone else. */
export const getWebsite = cache(async (id: string): Promise<Website | null> => {
  try {
    return (await sessionGet<ApiData<Website>>(`/api/birthday-websites/${encodeURIComponent(id)}`)).data;
  } catch (error) {
    if (error instanceof ApiError && (error.status === 404 || error.status === 403)) return null;
    throw error;
  }
});
