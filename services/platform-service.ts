import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { ApiError } from "@/lib/api/error";
import { publicGet } from "@/lib/api/server";
import { platformDefaults } from "@/lib/platform-defaults";
import type { ApiData } from "@/types/api";
import type { Platform } from "@/types/platform";

/** Name, pictures and limits. Every page uses it, so it never fails: without the API it gives the defaults. */
export async function getPlatform(): Promise<Platform> {
  "use cache";
  cacheTag("platform");

  try {
    const { data } = await publicGet<ApiData<Platform>>("/api/platform");
    cacheLife("minutes");
    return data;
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    cacheLife({ stale: 30, revalidate: 5, expire: 3600 });
    return platformDefaults;
  }
}
