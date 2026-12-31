import { RemoteImage } from "@/components/ui/remote-image";
import { cn } from "@/lib/cn";

/** The wide photo behind the greeting, tinted with the page color so text stays readable. */
export function CoverPhoto({ src, className }: { src: string; className?: string }) {
  return (
    <div aria-hidden className={cn("absolute inset-0 -z-10", className)}>
      <RemoteImage src={src} alt="" fill preload sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-linear-to-b from-t-bg/60 via-t-bg/80 to-t-bg/90" />
    </div>
  );
}
