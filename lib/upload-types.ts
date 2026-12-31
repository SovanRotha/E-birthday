import type { Platform, UploadKind } from "@/types/platform";

const mimeTypes: Record<string, string> = {
  jpg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  mp3: "audio/mpeg",
  m4a: "audio/mp4,audio/x-m4a",
  aac: "audio/aac",
  wav: "audio/wav",
  ogg: "audio/ogg",
  mp4: "video/mp4",
  webm: "video/webm",
  mov: "video/quicktime",
};

/** For a file input. Leaving out HEIC makes iPhones convert photos to JPEG. */
export function acceptedTypes(platform: Platform, ...kinds: UploadKind[]): string {
  return kinds
    .flatMap((kind) => platform[`${kind}_types`])
    .map((type) => mimeTypes[type])
    .filter(Boolean)
    .join(",");
}

export const typeName = (type: string): string =>
  ({ webp: "WebP", webm: "WebM" })[type] ?? type.toUpperCase();

/** "JPG, PNG or WebP, up to 10 MB" */
export function uploadHint(platform: Platform, kind: UploadKind): string {
  const names = platform[`${kind}_types`].map(typeName);
  const last = names.pop();
  return `${names.length > 0 ? `${names.join(", ")} or ` : ""}${last}, up to ${platform[`${kind}_max_mb`]} MB`;
}
