import type { ReactNode } from "react";
import { Panel } from "@/components/ui/panel";
import type { ActivityRow } from "@/types/admin";
import { Time } from "../time";

/** What someone did, written around the name of the thing. */
const sentences: Record<string, (label: ReactNode) => ReactNode> = {
  "user.registered": () => <>created an account</>,
  "user.activated": (label) => <>activated the account of {label}</>,
  "user.deactivated": (label) => <>deactivated the account of {label}</>,
  "user.role_changed": (label) => <>changed the role of {label}</>,
  "website.created": (label) => <>created a website for {label}</>,
  "website.duplicated": (label) => <>copied the website for {label}</>,
  "website.published": (label) => <>published the website for {label}</>,
  "website.unpublished": (label) => <>unpublished the website for {label}</>,
  "website.archived": (label) => <>archived the website for {label}</>,
  "website.deleted": (label) => <>deleted the website for {label}</>,
  "media.uploaded": (label) => <>uploaded {label}</>,
  "media.replaced": (label) => <>replaced a file with {label}</>,
  "media.deleted": (label) => <>deleted the file {label}</>,
  "music.added": (label) => <>added the song {label}</>,
  "music.updated": (label) => <>changed the song {label}</>,
  "music.deleted": (label) => <>deleted the song {label}</>,
  "theme.created": (label) => <>created the theme {label}</>,
  "theme.updated": (label) => <>changed the theme {label}</>,
  "theme.deleted": (label) => <>deleted the theme {label}</>,
  "wish.approved": (label) => <>approved a wish from {label}</>,
  "wish.rejected": (label) => <>rejected a wish from {label}</>,
  "wish.deleted": (label) => <>deleted a wish from {label}</>,
  "settings.updated": () => <>changed the platform settings</>,
};

export function ActivityFeed({ activity }: { activity: ActivityRow[] }) {
  return (
    <Panel>
      <h2 className="mb-3 text-xl">Recent activity</h2>
      {activity.length === 0 && (
        <p className="text-muted">
          Nothing yet. New accounts, published websites and changes by staff appear here.
        </p>
      )}
      <ol className="divide-y divide-line">
        {activity.map(({ id, action, subject_label, user, created_at }) => (
          <li key={id} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-0.5 py-3">
            <p className="min-w-0 text-muted wrap-anywhere">
              <span className="font-medium text-white">{user?.name ?? "Someone"}</span>{" "}
              {sentences[action]?.(<span className="text-white">{subject_label}</span>) ?? action}
            </p>
            <span className="text-sm text-muted">
              <Time value={created_at} />
            </span>
          </li>
        ))}
      </ol>
    </Panel>
  );
}
