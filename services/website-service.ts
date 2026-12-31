import { apiRequest } from "@/lib/api/client";
import type { WishRow, WishStatus } from "@/types/admin";
import type { ApiData, ApiPage } from "@/types/api";
import type { Design } from "@/types/theme";
import type {
  Gift,
  GiftType,
  Memory,
  MusicTrack,
  Photo,
  SectionContent,
  SectionType,
  Video,
  Website,
} from "@/types/website";

export interface WebsiteInput {
  birthday_person_name: string;
  birthday_date: string;
  timezone: string;
  age: number | null;
  theme_id: number;
  greeting_title: string | null;
  greeting_message: string | null;
  slug: string;
  visibility: Website["visibility"];
  /** Always sent whole. Null goes back to the theme. */
  design: Design | null;
}

export interface GiftInput {
  title: string;
  gift_type: GiftType;
  description: string | null;
  media_id?: number;
  url?: string;
}

export interface MemoryInput {
  title: string;
  description: string | null;
  event_date: string | null;
  /** Left out keeps the photo, null removes it. */
  media_id?: number | null;
  video_url: string | null;
}

export interface VideoTexts {
  title: string | null;
  caption: string | null;
}

export type ImagePurpose = "gallery" | "profile" | "cover" | "gift" | "memory";

const site = (id: number) => `/api/birthday-websites/${id}`;
const unwrap = async <T>(request: Promise<ApiData<T>>): Promise<T> => (await request).data;

export function formData(values: Record<string, string | File>): FormData {
  const form = new FormData();
  Object.entries(values).forEach(([key, value]) => form.append(key, value));
  return form;
}

export const websiteService = {
  create: (
    input: Pick<WebsiteInput, "birthday_person_name" | "birthday_date" | "timezone" | "age" | "theme_id">,
  ) => unwrap(apiRequest<ApiData<Website>>("POST", "/api/birthday-websites", input)),
  get: (id: number) => unwrap(apiRequest<ApiData<Website>>("GET", site(id))),
  update: (id: number, input: Partial<WebsiteInput>) =>
    unwrap(apiRequest<ApiData<Website>>("PUT", site(id), input)),
  duplicate: (id: number) => unwrap(apiRequest<ApiData<Website>>("POST", `${site(id)}/duplicate`)),
  remove: (id: number) => apiRequest<void>("DELETE", site(id)),
  publish: (id: number) => unwrap(apiRequest<ApiData<Website>>("POST", `${site(id)}/publish`)),
  unpublish: (id: number) => unwrap(apiRequest<ApiData<Website>>("POST", `${site(id)}/unpublish`)),

  updateSection: <T extends SectionType>(
    id: number,
    type: T,
    input: { title?: string | null; is_enabled?: boolean; content?: SectionContent[T] },
  ) => apiRequest<unknown>("PUT", `${site(id)}/sections/${type}`, input),

  orderSections: (id: number, types: SectionType[]) =>
    apiRequest<unknown>("PUT", `${site(id)}/sections/order`, { types }),

  uploadImage: (id: number, file: File, purpose: ImagePurpose) =>
    unwrap(apiRequest<ApiData<Photo>>("POST", `${site(id)}/media`, formData({ file, purpose }))),
  updatePhoto: (photoId: number, input: { caption?: string | null; is_featured?: boolean }) =>
    apiRequest<unknown>("PATCH", `/api/media/${photoId}`, input),
  orderPhotos: (id: number, ids: number[]) => apiRequest<unknown>("PUT", `${site(id)}/media/order`, { ids }),
  removePhoto: (photoId: number) => apiRequest<void>("DELETE", `/api/media/${photoId}`),
  addVideo: (id: number, source: { file: File } | { url: string }, { title, caption }: VideoTexts) =>
    unwrap(
      apiRequest<ApiData<Video>>(
        "POST",
        `${site(id)}/videos`,
        formData({ ...source, ...(title && { title }), ...(caption && { caption }) }),
      ),
    ),
  updateVideo: (videoId: number, input: VideoTexts) =>
    apiRequest<unknown>("PATCH", `/api/media/${videoId}`, input),
  orderVideos: (id: number, ids: number[]) => apiRequest<unknown>("PUT", `${site(id)}/videos/order`, { ids }),
  removeVideo: (videoId: number) => apiRequest<void>("DELETE", `/api/media/${videoId}`),

  removeProfileImage: (id: number) => apiRequest<void>("DELETE", `${site(id)}/profile-image`),
  removeCoverImage: (id: number) => apiRequest<void>("DELETE", `${site(id)}/cover-image`),

  addMemory: (id: number, input: MemoryInput) =>
    unwrap(apiRequest<ApiData<Memory>>("POST", `${site(id)}/memories`, input)),
  updateMemory: (memoryId: number, input: MemoryInput) =>
    unwrap(apiRequest<ApiData<Memory>>("PUT", `/api/memories/${memoryId}`, input)),
  orderMemories: (id: number, ids: number[]) =>
    apiRequest<unknown>("PUT", `${site(id)}/memories/order`, { ids }),
  removeMemory: (memoryId: number) => apiRequest<void>("DELETE", `/api/memories/${memoryId}`),

  addGift: (id: number, input: GiftInput) =>
    unwrap(apiRequest<ApiData<Gift>>("POST", `${site(id)}/gifts`, input)),
  updateGift: (giftId: number, input: GiftInput) =>
    unwrap(apiRequest<ApiData<Gift>>("PUT", `/api/gifts/${giftId}`, input)),
  removeGift: (giftId: number) => apiRequest<void>("DELETE", `/api/gifts/${giftId}`),

  listWishes: (id: number, page: number) =>
    apiRequest<ApiPage<WishRow>>("GET", `${site(id)}/wishes?page=${page}`),
  moderateWish: (wishId: number, status: Exclude<WishStatus, "pending">) =>
    apiRequest<unknown>("PATCH", `/api/wishes/${wishId}`, { status }),
  removeWish: (wishId: number) => apiRequest<void>("DELETE", `/api/wishes/${wishId}`),

  chooseMusic: (id: number, input: { music_id: number | null; autoplay_enabled?: boolean }) =>
    unwrap(apiRequest<ApiData<Website>>("PUT", `${site(id)}/music`, input)),
  listMusic: () => unwrap(apiRequest<ApiData<MusicTrack[]>>("GET", "/api/music")),
  uploadMusic: (file: File, title: string) =>
    unwrap(apiRequest<ApiData<MusicTrack>>("POST", "/api/music", formData({ file, title }))),
  removeMusic: (trackId: number) => apiRequest<void>("DELETE", `/api/music/${trackId}`),
};
