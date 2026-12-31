import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Panel } from "@/components/ui/panel";
import { Skeleton } from "@/components/ui/skeleton";
import { AdminHeading } from "@/features/admin/admin-heading";
import { listQuery } from "@/features/admin/filters";
import { Pagination } from "@/features/admin/pagination";
import { AccountStatus } from "@/features/admin/users/account-status";
import { RoleForm } from "@/features/admin/users/role-form";
import { UserBadges } from "@/features/admin/users/user-badges";
import { UserWebsites } from "@/features/admin/users/user-websites";
import { WebsiteTable } from "@/features/admin/websites/website-table";
import { requireStaff } from "@/lib/auth";
import { formatDay } from "@/lib/format-day";
import { getUser, listUserWebsites } from "@/services/admin-data";

export const metadata: Metadata = { title: "User" };

export default function UserPage(props: PageProps<"/admin/users/[id]">) {
  return (
    <>
      <Link
        href="/admin/users"
        className="mb-4 inline-flex min-h-11 items-center gap-2 text-sm text-muted hover:text-white"
      >
        <ArrowLeft aria-hidden className="size-4" />
        All users
      </Link>
      <Suspense fallback={<Skeleton className="h-96 rounded-panel" />}>
        <UserProfile {...props} />
      </Suspense>
    </>
  );
}

async function UserProfile({ params, searchParams }: PageProps<"/admin/users/[id]">) {
  const viewer = await requireStaff("manage_users");
  const user = await getUser((await params).id);
  if (!user) notFound();

  const { data: websites, meta } = await listUserWebsites(user.id, listQuery(await searchParams));
  const isSelf = viewer.id === user.id;
  const isSuper = viewer.role === "super_admin";

  return (
    <>
      <AdminHeading
        title={user.name}
        text={`${user.email}, joined ${formatDay(user.created_at.slice(0, 10))}`}
        action={<UserBadges user={user} />}
      />
      <div className="space-y-6">
        {isSelf ? (
          <Panel>
            <p className="text-muted">
              This is you. Someone else has to change your role or status, so nobody can lock themselves out.
            </p>
          </Panel>
        ) : (
          <>
            {isSuper && <RoleForm user={user} />}
            {(isSuper || user.role === "user") && <AccountStatus user={user} />}
          </>
        )}
        <section>
          <h2 className="mb-4 text-2xl">Websites</h2>
          {websites.length === 0 && <p className="text-muted">{user.name} has no websites.</p>}
          {websites.length > 0 &&
            (viewer.permissions.includes("manage_websites") ? (
              <WebsiteTable websites={websites} />
            ) : (
              <UserWebsites websites={websites} />
            ))}
          <Pagination meta={meta} />
        </section>
      </div>
    </>
  );
}
