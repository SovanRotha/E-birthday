"use server";

import { updateTag } from "next/cache";
import { requireStaff } from "@/lib/auth";

/** Drops the cached copy that visitors get, and loads the current admin page again. */
export async function refreshCached(tag: "themes" | "platform"): Promise<void> {
  await requireStaff();
  updateTag(tag === "themes" ? "themes" : "platform");
}
