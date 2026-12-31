"use client";

import { LoaderCircle } from "lucide-react";
import { useState } from "react";
import { RemoteImage } from "@/components/ui/remote-image";
import { ApiError } from "@/lib/api/error";
import { cn } from "@/lib/cn";
import { formatDay } from "@/lib/format-day";
import { wishService } from "@/services/wish-service";
import type { PageContent, Wish } from "@/types/website";
import { defaultText } from "../defaults";
import { usePage } from "../page-context";
import { Section } from "../section";
import { ThemeButton } from "../theme-button";
import { Problem } from "./themed-field";
import { WishForm } from "./wish-form";

interface WishesSectionProps {
  title: string | null;
  content: PageContent["wishes"];
}

/** What visitors wrote, and a place to add something. */
export function WishesSection({ title, content }: WishesSectionProps) {
  const { page } = usePage();
  const { is_open, prompt, wishes, has_more } = content;

  return (
    <Section
      title={title ?? (is_open ? defaultText.sectionTitles.wishes : "Wishes for you")}
      intro={is_open ? (prompt ?? defaultText.wishPrompt(page.name)) : undefined}
    >
      <div className="space-y-12">
        {is_open && (
          <div className="mx-auto max-w-2xl">
            <WishForm />
          </div>
        )}
        {wishes.length > 0 && <WishWall wishes={wishes} hasMore={has_more} />}
      </div>
    </Section>
  );
}

/** One or two wishes stay in the middle. */
const columns = ["max-w-md", "max-w-3xl sm:columns-2", "sm:columns-2 lg:columns-3"];

function WishWall({ wishes, hasMore }: { wishes: Wish[]; hasMore: boolean }) {
  const { page, isPreview } = usePage();
  const [older, setOlder] = useState<{ wishes: Wish[]; page: number; done: boolean }>({
    wishes: [],
    page: 1,
    done: !hasMore,
  });
  const [loading, setLoading] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);

  // A wish approved in the meantime pushes others to the next page, where they'd show up again.
  const first = new Set(wishes.map(({ id }) => id));
  const all = [...wishes, ...older.wishes.filter(({ id }) => !first.has(id))];

  async function loadMore() {
    setLoading(true);
    setProblem(null);
    try {
      const next = older.page + 1;
      const { data, meta } = await wishService.list(page.slug, next);
      setOlder((current) => {
        const known = new Set(current.wishes.map(({ id }) => id));
        return {
          wishes: [...current.wishes, ...data.filter(({ id }) => !known.has(id))],
          page: next,
          done: meta.current_page >= meta.last_page,
        };
      });
    } catch (error) {
      if (!(error instanceof ApiError)) throw error;
      setProblem(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <ul className={cn("mx-auto gap-5", columns[Math.min(all.length, 3) - 1])}>
        {all.map((wish) => (
          <WishCard key={wish.id} wish={wish} />
        ))}
      </ul>
      {!older.done && !isPreview && (
        <div className="mt-6 flex flex-col items-center">
          <ThemeButton quiet onClick={loadMore} disabled={loading}>
            {loading && <LoaderCircle aria-hidden className="size-5 animate-spin" />}
            Show more wishes
          </ThemeButton>
          {problem && <Problem>{problem}</Problem>}
        </div>
      )}
    </div>
  );
}

function WishCard({ wish }: { wish: Wish }) {
  return (
    <li className="mb-5 break-inside-avoid rounded-theme border border-t-border bg-t-surface p-6">
      <p className="leading-relaxed wrap-anywhere whitespace-pre-line">{wish.message}</p>
      <div className="mt-5 flex items-center gap-3">
        <span
          aria-hidden
          className="relative grid size-11 shrink-0 place-items-center overflow-hidden rounded-full bg-t-primary font-t-heading text-lg text-t-on-primary"
        >
          {wish.visitor_image ? (
            <RemoteImage src={wish.visitor_image} alt="" fill sizes="2.75rem" className="object-cover" />
          ) : (
            Array.from(wish.visitor_name)[0]?.toUpperCase()
          )}
        </span>
        <p className="min-w-0 leading-tight">
          <span className="block font-semibold wrap-anywhere">{wish.visitor_name}</span>
          <time dateTime={wish.created_at} className="text-sm text-t-muted">
            {formatDay(wish.created_at.slice(0, 10))}
          </time>
        </p>
      </div>
    </li>
  );
}
