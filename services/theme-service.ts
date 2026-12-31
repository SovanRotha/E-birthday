import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { publicGet } from "@/lib/api/server";
import type { ApiData } from "@/types/api";
import type { Theme } from "@/types/theme";

/** Active themes, default first. Shared by all visitors, so cached for minutes. */
export async function getThemes(): Promise<Theme[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("themes");

  const { data } = await publicGet<ApiData<Theme[]>>("/api/themes");
  return data;
}
