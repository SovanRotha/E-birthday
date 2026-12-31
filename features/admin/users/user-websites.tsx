import { StatusLabel } from "@/features/websites/status-label";
import type { WebsiteRow } from "@/types/admin";
import { Avatar } from "../avatar";
import { listStyles } from "../row-styles";

/** For staff who may see a person's websites but not change them. */
export function UserWebsites({ websites }: { websites: WebsiteRow[] }) {
  return (
    <ul className={listStyles}>
      {websites.map((website) => (
        <li key={website.id} className="flex items-center gap-4 px-4 py-4 sm:px-5">
          <Avatar name={website.birthday_person_name} image={website.profile_image} />
          <div className="min-w-0 flex-1">
            <p className="truncate font-medium">{website.birthday_person_name}</p>
            <p className="truncate text-sm text-muted">/{website.slug}</p>
          </div>
          <StatusLabel status={website.status} />
        </li>
      ))}
    </ul>
  );
}
