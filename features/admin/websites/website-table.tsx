import type { WebsiteRow } from "@/types/admin";
import { listStyles } from "../row-styles";
import { WebsiteTableRow } from "./website-table-row";

export function WebsiteTable({ websites }: { websites: WebsiteRow[] }) {
  return (
    <ul className={listStyles}>
      {websites.map((website) => (
        <WebsiteTableRow key={website.id} website={website} />
      ))}
    </ul>
  );
}
