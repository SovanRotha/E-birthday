import Link from "next/link";
import { Panel } from "@/components/ui/panel";
import { StatusLabel } from "@/features/websites/status-label";
import type { WebsiteRow } from "@/types/admin";
import { Avatar } from "../avatar";
import { Time } from "../time";

interface RecentWebsitesProps {
  title: string;
  websites: WebsiteRow[];
  show: "created_at" | "updated_at";
}

export function RecentWebsites({ title, websites, show }: RecentWebsitesProps) {
  return (
    <Panel className="min-w-0">
      <h2 className="mb-3 text-xl">{title}</h2>
      {websites.length === 0 && <p className="text-muted">No websites yet.</p>}
      <ul className="divide-y divide-line">
        {websites.map((website) => (
          <li key={website.id}>
            <Link
              href={`/dashboard/websites/${website.id}`}
              className="group flex items-center gap-3 rounded-lg py-3"
            >
              <Avatar name={website.birthday_person_name} image={website.profile_image} />
              <span className="min-w-0 flex-1">
                <span className="block truncate font-medium group-hover:text-blush">
                  {website.birthday_person_name}
                </span>
                <span className="block truncate text-sm text-muted">by {website.owner?.name}</span>
              </span>
              <span className="shrink-0 text-right text-sm text-muted">
                <StatusLabel status={website.status} />
                <span className="block">
                  <Time value={website[show]} />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
