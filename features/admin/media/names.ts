import type { MediaPurpose } from "@/types/admin";
import type { UploadKind } from "@/types/platform";

export const typeNames: Record<UploadKind, string> = { image: "Images", video: "Videos", audio: "Audio" };

/** Files of a website are collected by where they are used. */
export const purposeNames: Record<MediaPurpose, string> = {
  library: "Platform library",
  gallery: "Gallery photos",
  profile: "Main photos",
  cover: "Cover photos",
  memory: "Story photos",
  gift: "Gift photos",
  video: "Birthday videos",
  wish: "Photos of well-wishers",
};
