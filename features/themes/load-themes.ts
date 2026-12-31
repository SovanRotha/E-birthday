import "server-only";

import { connection } from "next/server";
import { ApiError } from "@/lib/api/error";
import { getThemes } from "@/services/theme-service";
import type { Theme } from "@/types/theme";

type Result = { themes: Theme[]; error: null } | { themes: null; error: string };

/** Loads themes at request time, so building the site never needs a running API. */
export async function loadThemes(): Promise<Result> {
  await connection();
  try {
    const themes = await getThemes();
    return themes.length > 0
      ? { themes, error: null }
      : { themes: null, error: "No themes are available right now." };
  } catch (error) {
    return {
      themes: null,
      error: error instanceof ApiError ? error.message : "The server had a problem. Try again in a moment.",
    };
  }
}
