import { apiRequest } from "@/lib/api/client";
import type { ApiMessage, ApiPage } from "@/types/api";
import type { Wish } from "@/types/website";
import { formData } from "./website-service";

export interface WishInput {
  visitor_name: string;
  message: string;
  image: File | null;
  /** Hidden from people. See wish-form.tsx. */
  homepage: string;
}

const wishes = (slug: string) => `/api/public/birthday/${encodeURIComponent(slug)}/wishes`;

/** What visitors can do with wishes. Approving them is in websiteService. */
export const wishService = {
  send: (slug: string, { image, ...texts }: WishInput) =>
    apiRequest<ApiMessage>("POST", wishes(slug), formData({ ...texts, ...(image && { image }) })),
  list: (slug: string, page: number) => apiRequest<ApiPage<Wish>>("GET", `${wishes(slug)}?page=${page}`),
};
