import Link from "next/link";
import { cn } from "@/lib/cn";

interface StatTileProps {
  label: string;
  value: number;
  detail?: string;
  href?: string;
}

export function StatTile({ label, value, detail, href }: StatTileProps) {
  return (
    <div
      className={cn(
        "relative rounded-panel border border-line bg-dusk p-4 shadow-panel sm:p-6",
        href && "transition-colors hover:border-blush/60",
      )}
    >
      <dt className="text-sm text-muted">
        {/* The link covers the whole tile. */}
        {href ? (
          <Link href={href} className="after:absolute after:inset-0 after:rounded-panel">
            {label}
          </Link>
        ) : (
          label
        )}
      </dt>
      <dd className="mt-2 text-3xl font-semibold sm:text-4xl">{value.toLocaleString("en")}</dd>
      {detail && <dd className="mt-2 text-sm text-muted">{detail}</dd>}
    </div>
  );
}
