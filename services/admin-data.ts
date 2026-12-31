import "server-only";

import { cache } from "react";
import { ApiError } from "@/lib/api/error";
import { sessionGet } from "@/lib/api/server";
import type {
  MediaPage,
  MusicRow,
  Overview,
  Settings,
  ThemeRow,
  UserRow,
  WebsiteRow,
  WishPage,
} from "@/types/admin";
import type { ApiData, ApiPage } from "@/types/api";

/** Everything the admin pages read. The API checks the permission on each request. */
const get = async <T>(path: string): Promise<T> => sessionGet<T>(`/api/admin/${path}`);
const data = async <T>(path: string): Promise<T> => (await get<ApiData<T>>(path)).data;

async function dataOrNull<T>(path: string): Promise<T | null> {
  try {
    return await data<T>(path);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}

export const getOverview = () => data<Overview>("overview");
export const listWebsites = (query: string) => get<ApiPage<WebsiteRow>>(`websites?${query}`);
export const listUsers = (query: string) => get<ApiPage<UserRow>>(`users?${query}`);
export const getUser = cache((id: string) => dataOrNull<UserRow>(`users/${encodeURIComponent(id)}`));
export const listUserWebsites = (id: number, query: string) =>
  get<ApiPage<WebsiteRow>>(`users/${id}/websites?${query}`);
export const listMedia = (query: string) => get<MediaPage>(`media?${query}`);
export const listMusic = (query: string) => get<ApiPage<MusicRow>>(`music?${query}`);
export const listThemes = () => data<ThemeRow[]>("themes");
export const getTheme = cache((id: string) => dataOrNull<ThemeRow>(`themes/${encodeURIComponent(id)}`));
export const listWishes = (query: string) => get<WishPage>(`wishes?${query}`);
export const getSettings = () => data<Settings>("settings");
