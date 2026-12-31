"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Notice } from "@/components/ui/notice";
import { Skeleton } from "@/components/ui/skeleton";
import { WishItem } from "@/features/wishes/wish-item";
import { ApiError } from "@/lib/api/error";
import { websiteService } from "@/services/website-service";
import type { WishRow } from "@/types/admin";
import type { ApiPage } from "@/types/api";
import { useEditor } from "../editor-context";

/** Everything visitors sent, those still waiting first. */
export function ReceivedWishes() {
  const { website, change } = useEditor();
  const { id } = website;
  const [pageNumber, setPageNumber] = useState(1);
  const [page, setPage] = useState<ApiPage<WishRow> | null>(null);
  const [problem, setProblem] = useState<string | null>(null);

  // Another number loads the same page again.
  const [round, setRound] = useState(0);
  const reload = () => setRound((count) => count + 1);

  useEffect(() => {
    let current = true;
    websiteService.listWishes(id, pageNumber).then(
      (loaded) => {
        if (!current) return;
        setProblem(null);
        // The last wish of the last page was deleted.
        if (loaded.data.length === 0 && pageNumber > 1) setPageNumber(pageNumber - 1);
        else setPage(loaded);
      },
      (error: unknown) => {
        if (!(error instanceof ApiError)) throw error;
        if (current) setProblem(error.message);
      },
    );
    return () => {
      current = false;
    };
  }, [id, pageNumber, round]);

  if (problem) {
    return (
      <div className="space-y-4">
        <Notice tone="error">{problem}</Notice>
        <Button variant="secondary" onClick={reload}>
          Try again
        </Button>
      </div>
    );
  }
  if (!page) return <Skeleton className="h-32" />;
  if (page.data.length === 0) {
    return (
      <p className="text-sm text-muted">
        {website.status === "published"
          ? "None yet. Share the link, and wishes for you to read appear here."
          : "None yet. Visitors can send wishes once the website is published."}
      </p>
    );
  }

  const { current_page, last_page } = page.meta;

  return (
    <div className="space-y-4">
      <ul className="divide-y divide-line rounded-xl border border-line bg-night">
        {page.data.map((wish) => (
          <WishItem
            key={wish.id}
            wish={wish}
            run={async (action, done) => {
              const worked = await change(action, done);
              reload();
              return worked;
            }}
          />
        ))}
      </ul>
      {last_page > 1 && (
        <nav aria-label="Pages of wishes" className="flex items-center justify-between gap-3">
          <Button
            variant="ghost"
            disabled={current_page === 1}
            onClick={() => setPageNumber(current_page - 1)}
          >
            Previous
          </Button>
          <span className="text-sm text-muted">
            {current_page} of {last_page}
          </span>
          <Button
            variant="ghost"
            disabled={current_page === last_page}
            onClick={() => setPageNumber(current_page + 1)}
          >
            Next
          </Button>
        </nav>
      )}
    </div>
  );
}
