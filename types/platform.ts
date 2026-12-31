export type UploadKind = "image" | "audio" | "video";

/** Public platform settings, as GET /api/platform returns them. */
export interface Platform {
  platform_name: string;
  logo: string | null;
  favicon: string | null;
  share_title: string | null;
  share_description: string | null;
  share_image: string | null;
  seo_title: string | null;
  seo_description: string | null;
  seo_indexable: boolean;
  image_max_mb: number;
  audio_max_mb: number;
  video_max_mb: number;
  photos_per_website: number;
  image_types: string[];
  audio_types: string[];
  video_types: string[];
  maintenance_mode: boolean;
  maintenance_message: string | null;
}
