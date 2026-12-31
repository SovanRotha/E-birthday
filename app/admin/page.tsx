import type { Metadata } from "next";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { ActivityFeed } from "@/features/admin/overview/activity-feed";
import { DailyChart } from "@/features/admin/overview/daily-chart";
import { RecentWebsites } from "@/features/admin/overview/recent-websites";
import { StatTile } from "@/features/admin/overview/stat-tile";
import { AdminHeading } from "@/features/admin/admin-heading";
import { formatSize } from "@/lib/format-size";
import { requireStaff } from "@/lib/auth";
import { getOverview } from "@/services/admin-data";
import type { Permission } from "@/types/user";

export const metadata: Metadata = { title: "Admin overview" };

export default function OverviewPage() {
  return (
    <>
      <AdminHeading title="Overview" />
      <Suspense fallback={<OverviewSkeleton />}>
        <Overview />
      </Suspense>
    </>
  );
}

const sum = (counts: Partial<Record<string, number>>) =>
  Object.values(counts).reduce<number>((total, count) => total + (count ?? 0), 0);

async function Overview() {
  const user = await requireStaff();
  const { websites, wishes, users, media, daily, recently_created, recently_updated, activity } =
    await getOverview();
  // Tiles only lead somewhere the reader is allowed to go.
  const link = (permission: Permission, href: string) =>
    user.permissions.includes(permission) ? href : undefined;

  return (
    <div className="space-y-6">
      <dl className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <StatTile
          label="Websites"
          value={sum(websites)}
          detail={`${websites.published ?? 0} published, ${websites.draft ?? 0} ${websites.draft === 1 ? "draft" : "drafts"}${websites.archived ? `, ${websites.archived} archived` : ""}`}
          href={link("manage_websites", "/admin/websites")}
        />
        <StatTile label="Registered users" value={users} href={link("manage_users", "/admin/users")} />
        <StatTile
          label="Uploaded media"
          value={media.count}
          detail={formatSize(media.bytes)}
          href={link("manage_media", "/admin/media")}
        />
        <StatTile
          label="Wishes"
          value={sum(wishes)}
          detail={`${wishes.pending ?? 0} waiting for review`}
          href={link("manage_wishes", "/admin/wishes")}
        />
      </dl>
      <div className="grid gap-6 xl:grid-cols-2">
        <DailyChart
          title="New websites"
          noun={["website", "websites"]}
          color="var(--color-chart-websites)"
          days={daily.map(({ date, websites: count }) => ({ date, count }))}
        />
        <DailyChart
          title="New users"
          noun={["user", "users"]}
          color="var(--color-chart-users)"
          days={daily.map(({ date, users: count }) => ({ date, count }))}
        />
      </div>
      {recently_created && recently_updated && (
        <div className="grid gap-6 xl:grid-cols-2">
          <RecentWebsites title="Recently created" websites={recently_created} show="created_at" />
          <RecentWebsites title="Recently updated" websites={recently_updated} show="updated_at" />
        </div>
      )}
      <ActivityFeed activity={activity} />
    </div>
  );
}

function OverviewSkeleton() {
  return (
    <div role="status" aria-label="Loading" className="space-y-6">
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {[0, 1, 2, 3].map((item) => (
          <Skeleton key={item} className="h-32 rounded-panel" />
        ))}
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <Skeleton className="h-72 rounded-panel" />
        <Skeleton className="h-72 rounded-panel" />
      </div>
    </div>
  );
}
