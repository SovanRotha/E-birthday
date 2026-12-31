import type { Platform } from "@/types/platform";

/** Shown while the API can't be reached. Mirrors App\\Support\\PlatformSettings. */
export const platformDefaults: Platform = {
  platform_name: "E-Birthday",
  logo: null,
  favicon: null,
  share_title: null,
  share_description: null,
  share_image: null,
  seo_title: null,
  seo_description: null,
  seo_indexable: true,
  image_max_mb: 10,
  audio_max_mb: 15,
  video_max_mb: 50,
  photos_per_website: 60,
  image_types: ["jpg", "png", "webp"],
  audio_types: ["mp3", "m4a", "aac", "wav", "ogg"],
  video_types: ["mp4", "webm", "mov"],
  maintenance_mode: false,
  maintenance_message: null,
};
