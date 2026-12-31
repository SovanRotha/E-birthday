import type { ImageLoaderProps } from "next/image";

const UPLOAD = "/image/upload/";

export function isCloudinary(url: string): boolean {
  return url.startsWith("https://res.cloudinary.com/") && url.includes(UPLOAD);
}

/** Asks Cloudinary for the size and format that suit the visitor's screen and browser. */
export function cloudinaryLoader({ src, width, quality }: ImageLoaderProps): string {
  const transformation = `f_auto,q_${quality ?? "auto"},c_limit,w_${width}`;
  return src.replace(UPLOAD, `${UPLOAD}${transformation}/`);
}
