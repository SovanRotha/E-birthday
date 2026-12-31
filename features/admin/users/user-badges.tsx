import type { UserRow } from "@/types/admin";
import { Badge } from "../badge";

/** Only says what is out of the ordinary. */
export function UserBadges({ user }: { user: UserRow }) {
  return (
    <span className="flex flex-wrap gap-2">
      {user.role !== "user" && <Badge tone="gold">{user.role === "admin" ? "Admin" : "Super admin"}</Badge>}
      {user.status === "inactive" && <Badge tone="danger">Deactivated</Badge>}
    </span>
  );
}
