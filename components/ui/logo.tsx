import Link from "next/link";
import { RemoteImage } from "./remote-image";

/** Plain props, so pages without server data (such as the error page) can still show it. */
export function Logo({ name = "E-Birthday", image = null }: { name?: string; image?: string | null }) {
  return (
    <Link href="/" className="inline-flex min-h-11 items-center gap-2.5 rounded-lg font-display text-lg">
      {image ? (
        <RemoteImage src={image} alt="" width={96} height={32} className="h-8 w-auto object-contain" />
      ) : (
        <svg aria-hidden viewBox="0 0 24 24" className="size-6">
          <path
            d="M12 1.5c2.4 2.7 3.4 4.4 3.4 6a3.4 3.4 0 0 1-6.8 0c0-1.6 1-3.3 3.4-6Z"
            fill="var(--color-gold)"
          />
          <rect x="9.5" y="12" width="5" height="10.5" rx="1.4" fill="var(--color-blush)" />
        </svg>
      )}
      {name}
    </Link>
  );
}
