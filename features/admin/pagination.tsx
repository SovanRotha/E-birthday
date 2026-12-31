"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { buttonStyles } from "@/components/ui/button-styles";
import type { ApiPage } from "@/types/api";

/** Keeps the filters in the address while moving between pages. */
export function Pagination({ meta }: { meta: ApiPage<unknown>["meta"] }) {
  const pathname = usePathname();
  const params = useSearchParams();
  if (meta.last_page <= 1) return null;

  const link = (page: number) => {
    const next = new URLSearchParams(params);
    next.set("page", String(page));
    return `${pathname}?${next}`;
  };

  return (
    <nav aria-label="Pages" className="mt-8 flex flex-wrap items-center justify-center gap-4">
      {meta.current_page > 1 && (
        <Link href={link(meta.current_page - 1)} className={buttonStyles("secondary")}>
          Previous
        </Link>
      )}
      <span className="text-sm text-muted">
        Page {meta.current_page} of {meta.last_page}
      </span>
      {meta.current_page < meta.last_page && (
        <Link href={link(meta.current_page + 1)} className={buttonStyles("secondary")}>
          Next
        </Link>
      )}
    </nav>
  );
}
