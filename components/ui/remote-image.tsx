import Image, { type ImageProps } from "next/image";
import { cloudinaryLoader, isCloudinary } from "@/lib/cloudinary-loader";

/** Resized by this website itself. Mirrors images.remotePatterns in next.config.ts. */
const passedOn = /^https:\/\/(i\.ytimg\.com\/vi|i\.vimeocdn\.com)\//;

interface RemoteImageProps extends Omit<ImageProps, "src" | "loader" | "unoptimized"> {
  src: string;
}

/** An uploaded image. Cloudinary resizes it; files stored elsewhere are shown as they are. */
export function RemoteImage({ src, alt, ...props }: RemoteImageProps) {
  return isCloudinary(src) ? (
    <Image src={src} alt={alt} loader={cloudinaryLoader} {...props} />
  ) : (
    <Image src={src} alt={alt} unoptimized={!passedOn.test(src)} {...props} />
  );
}
