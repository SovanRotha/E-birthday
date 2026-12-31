import { apiRequest } from "@/lib/api/client";
import type { MediaRow, Settings, ThemeRow, UserRow, WebsiteStatus } from "@/types/admin";
import type { ApiData } from "@/types/api";
import type { ThemeConfiguration } from "@/types/theme";
import type { Permission, UserRole } from "@/types/user";
import { formData } from "./website-service";

type Method = Parameters<typeof apiRequest>[0];
const send = async <T>(method: Method, path: string, body?: unknown): Promise<T> =>
  (await apiRequest<ApiData<T> | undefined>(method, `/api/admin/${path}`, body))?.data as T;

export interface ThemeInput {
  name: string;
  description: string | null;
  configuration: ThemeConfiguration;
}

export type SettingsImage = "logo" | "favicon" | "share_image";

/** Changes made in the admin area. Shared actions, such as deleting a website, are in websiteService. */
export const adminService = {
  setWebsiteStatus: (id: number, status: WebsiteStatus) =>
    send<unknown>("PUT", `websites/${id}/status`, { status }),

  setUserStatus: (id: number, status: UserRow["status"]) =>
    send<unknown>("PUT", `users/${id}/status`, { status }),
  setUserRole: (id: number, role: UserRole, permissions: Permission[]) =>
    send<unknown>("PUT", `users/${id}/role`, { role, permissions }),

  uploadMedia: (file: File, folder: string | null) =>
    send<MediaRow>("POST", "media", formData({ file, ...(folder && { folder }) })),
  updateMedia: (id: number, input: { file_name?: string; folder?: string | null }) =>
    send<unknown>("PATCH", `media/${id}`, input),
  replaceMedia: (id: number, file: File) => send<unknown>("POST", `media/${id}/file`, formData({ file })),

  addMusic: (input: { title: string; artist: string; file: File; cover: File | null }) =>
    send<unknown>(
      "POST",
      "music",
      formData({
        title: input.title,
        file: input.file,
        ...(input.artist && { artist: input.artist }),
        ...(input.cover && { cover: input.cover }),
      }),
    ),
  updateMusic: (id: number, input: { title?: string; artist?: string | null; is_active?: boolean }) =>
    send<unknown>("PATCH", `music/${id}`, input),
  setMusicCover: (id: number, file: File) => send<unknown>("POST", `music/${id}/cover`, formData({ file })),
  removeMusicCover: (id: number) => send<unknown>("DELETE", `music/${id}/cover`),

  createTheme: (input: ThemeInput) => send<ThemeRow>("POST", "themes", input),
  updateTheme: (id: number, input: Partial<ThemeInput> & { is_active?: boolean }) =>
    send<ThemeRow>("PATCH", `themes/${id}`, input),
  makeDefaultTheme: (id: number) => send<unknown>("POST", `themes/${id}/default`),
  removeTheme: (id: number) => send<unknown>("DELETE", `themes/${id}`),

  updateSettings: (input: Partial<Settings>) => send<Settings>("PATCH", "settings", input),
  setSettingsImage: (image: SettingsImage, file: File) =>
    send<Settings>("POST", `settings/images/${image}`, formData({ file })),
  removeSettingsImage: (image: SettingsImage) => send<Settings>("DELETE", `settings/images/${image}`),
};
