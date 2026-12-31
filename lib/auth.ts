import "server-only";

import { redirect } from "next/navigation";
import { cache } from "react";
import type { ApiData } from "@/types/api";
import { getPlatform } from "@/services/platform-service";
import { type Permission, type User, isStaff } from "@/types/user";
import { ApiError } from "./api/error";
import { sessionGet } from "./api/server";

/** The signed-in user, or null for guests. Read once per request. */
export const getCurrentUser = cache(async (): Promise<User | null> => {
  try {
    const { data } = await sessionGet<ApiData<User>>("/api/me");
    return data;
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) return null;
    throw error;
  }
});

/** For signed-in pages. The API still authorizes every request on its own. */
export async function requireUser(): Promise<User> {
  const [user, platform] = await Promise.all([getCurrentUser(), getPlatform()]);
  if (!user) redirect("/login");
  if (platform.maintenance_mode && !isStaff(user)) redirect("/maintenance");
  return user;
}

/** For admin pages. Staff without the permission go back to the overview. */
export async function requireStaff(permission?: Permission): Promise<User> {
  const user = await requireUser();
  if (!isStaff(user)) redirect("/dashboard");
  if (permission && !user.permissions.includes(permission)) redirect("/admin");
  return user;
}

/** For public pages, which must keep working when the API is down. */
export async function getOptionalUser(): Promise<User | null> {
  try {
    return await getCurrentUser();
  } catch (error) {
    if (error instanceof ApiError) return null;
    throw error;
  }
}
