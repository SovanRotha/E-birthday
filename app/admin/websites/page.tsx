import type { Metadata } from "next";
import { Suspense } from "react";
import { NewWebsiteLink } from "@/features/websites/website-list";
import { EmptyList } from "@/features/admin/empty-list";
import { FilterBar } from "@/features/admin/filter-bar";
import { type SelectFilter, listQuery } from "@/features/admin/filters";
import { Pagination } from "@/features/admin/pagination";
import { WebsiteTable } from "@/features/admin/websites/website-table";
import { listWebsites } from "@/services/admin-data";

const filters: SelectFilter[] = [
  {
    name: "status",
    label: "Status",
    all: "Any status",
    options: [
      { value: "draft", label: "Draft" },
      { value: "published", label: "Published" },
      { value: "archived", label: "Archived" },
    ],
  },
];

import { AdminHeading } from "@/features/admin/admin-heading";
import { ListSkeleton } from "@/features/admin/list-skeleton";
import { requireStaff } from "@/lib/auth";

export const metadata: Metadata = { title: "Websites" };

export default function WebsitesPage({ searchParams }: PageProps<"/admin/websites">) {
  return (
    <>
      <AdminHeading
        title="Websites"
        text="Every birthday website on the platform."
        action={<NewWebsiteLink />}
      />
      <Suspense fallback={<ListSkeleton />}>
        <Websites searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function Websites({ searchParams }: Pick<PageProps<"/admin/websites">, "searchParams">) {
  await requireStaff("manage_websites");
  const query = listQuery(await searchParams, filters);
  const { data: websites, meta } = await listWebsites(query);

  return (
    <>
      <FilterBar placeholder="Name, address or owner" filters={filters} />
      {websites.length > 0 ? (
        <WebsiteTable websites={websites} />
      ) : (
        <EmptyList
          filtered={query !== ""}
          title="No websites yet"
          text="Websites appear here as soon as someone makes one."
        />
      )}
      <Pagination meta={meta} />
    </>
  );
}
