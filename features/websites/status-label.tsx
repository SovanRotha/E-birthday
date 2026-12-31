import { cn } from "@/lib/cn";
import type { WebsiteSummary } from "@/types/website";

const labels = { draft: "Draft", published: "Published", archived: "Archived" };

export function StatusLabel({ status }: { status: WebsiteSummary["status"] }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm text-muted">
      <span
        aria-hidden
        className={cn("size-2 rounded-full", status === "published" ? "bg-gold" : "border border-muted")}
      />
      {labels[status]}
    </span>
  );
}
