import { Plus } from "lucide-react";
import Link from "next/link";
import { buttonStyles } from "@/components/ui/button-styles";
import type { ApiPage } from "@/types/api";
import type { WebsiteSummary } from "@/types/website";
import { formatDay } from "@/lib/format-day";
import { waitingWishes } from "./parts";
import { StatusLabel } from "./status-label";
import { WebsiteCover } from "./website-cover";

export function WebsiteList({
  websites,
  meta,
}: {
  websites: WebsiteSummary[];
  meta: ApiPage<unknown>["meta"];
}) {
  return (
    <>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {websites.map((website) => {
          const waiting = waitingWishes(website);
          return (
            <li key={website.id}>
              <Link href={`/dashboard/websites/${website.id}`} className="group block rounded-panel">
                <div className="overflow-hidden rounded-panel border border-line shadow-panel transition duration-300 group-hover:-translate-y-1 group-hover:border-blush/60">
                  {website.theme ? (
                    <WebsiteCover
                      website={website}
                      configuration={website.theme.configuration}
                      className="aspect-[4/3]"
                    />
                  ) : (
                    <div className="aspect-[4/3] bg-card" />
                  )}
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <h2 className="truncate text-xl group-hover:text-blush">{website.birthday_person_name}</h2>
                  <StatusLabel status={website.status} />
                </div>
                <p className="mt-1 flex flex-wrap justify-between gap-x-4 text-sm text-muted">
                  {formatDay(website.next_birthday)}
                  {waiting && <span className="font-medium text-gold">{waiting}</span>}
                </p>
              </Link>
            </li>
          );
        })}
      </ul>
      {meta.last_page > 1 && (
        <nav aria-label="Pages" className="mt-12 flex items-center justify-center gap-4">
          {meta.current_page > 1 && (
            <Link href={`/dashboard?page=${meta.current_page - 1}`} className={buttonStyles("secondary")}>
              Newer
            </Link>
          )}
          <span className="text-sm text-muted">
            Page {meta.current_page} of {meta.last_page}
          </span>
          {meta.current_page < meta.last_page && (
            <Link href={`/dashboard?page=${meta.current_page + 1}`} className={buttonStyles("secondary")}>
              Older
            </Link>
          )}
        </nav>
      )}
    </>
  );
}

export function NoWebsites() {
  return (
    <div className="rounded-panel border border-dashed border-outline px-6 py-16 text-center">
      <h2 className="text-2xl">Whose birthday is next?</h2>
      <p className="mx-auto mt-3 mb-8 max-w-[42ch] text-muted">
        Start with their name and date. You can add photos, a letter and surprises afterwards.
      </p>
      <NewWebsiteLink />
    </div>
  );
}

export function NewWebsiteLink() {
  return (
    <Link href="/dashboard/websites/new" className={buttonStyles()}>
      <Plus aria-hidden className="size-4" />
      New birthday website
    </Link>
  );
}
