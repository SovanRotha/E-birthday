import type { Metadata } from "next";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { NewWebsiteLink, NoWebsites, WebsiteList } from "@/features/websites/website-list";
import { requireUser } from "@/lib/auth";
import { getMyWebsites } from "@/services/website-list-service";

export const metadata: Metadata = { title: "Your websites" };

export default function DashboardPage({ searchParams }: PageProps<"/dashboard">) {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <Dashboard searchParams={searchParams} />
    </Suspense>
  );
}

async function Dashboard({ searchParams }: Pick<PageProps<"/dashboard">, "searchParams">) {
  const user = await requireUser();
  const page = Math.max(1, Math.trunc(Number((await searchParams).page)) || 1);
  const { data: websites, meta } = await getMyWebsites(page);

  return (
    <>
      <div className="mb-10 flex flex-wrap items-center justify-between gap-5">
        <h1 className="text-4xl leading-tight wrap-anywhere">Hello, {user.name}</h1>
        {meta.total > 0 && <NewWebsiteLink />}
      </div>
      {meta.total > 0 ? <WebsiteList websites={websites} meta={meta} /> : <NoWebsites />}
    </>
  );
}

function DashboardSkeleton() {
  return (
    <div role="status" aria-label="Loading">
      <Skeleton className="mb-10 h-11 w-64" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((item) => (
          <Skeleton key={item} className="aspect-[4/3] rounded-panel" />
        ))}
      </div>
    </div>
  );
}
