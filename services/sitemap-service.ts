import "server-only";

import { cacheLife } from "next/cache";
import { ApiError } from "@/lib/api/error";
import { publicGet } from "@/lib/api/server";
import type { ApiData } from "@/types/api";

export interface ListedPage {
  slug: string;
  updated_at: string;
}

/** Published pages whose owner allowed search engines. Empty while the API can't be reached. */
export async function getListedPages(): Promise<ListedPage[]> {
  "use cache";

  try {
    const { data } = await publicGet<ApiData<ListedPage[]>>("/api/public/birthday");
    // A page that is taken offline must leave the list soon.
    cacheLife("minutes");
    return data;
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    cacheLife({ stale: 30, revalidate: 5, expire: 3600 });
    return [];
  }
}
