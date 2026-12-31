import type { Metadata } from "next";
import { Suspense } from "react";
import { EmptyList } from "@/features/admin/empty-list";
import { FilterBar } from "@/features/admin/filter-bar";
import { type SelectFilter, listQuery } from "@/features/admin/filters";
import { Pagination } from "@/features/admin/pagination";
import { WishList } from "@/features/admin/wishes/wish-list";
import { listWishes } from "@/services/admin-data";

const statusFilter: SelectFilter = {
  name: "status",
  label: "Status",
  all: "Any status",
  options: [
    { value: "pending", label: "Waiting" },
    { value: "approved", label: "Approved" },
    { value: "rejected", label: "Rejected" },
  ],
};

import { AdminHeading } from "@/features/admin/admin-heading";
import { ListSkeleton } from "@/features/admin/list-skeleton";
import { requireStaff } from "@/lib/auth";

export const metadata: Metadata = { title: "Wishes" };

export default function WishesPage({ searchParams }: PageProps<"/admin/wishes">) {
  return (
    <>
      <AdminHeading title="Wishes" text="Only approved wishes are shown to visitors." />
      <Suspense fallback={<ListSkeleton />}>
        <Wishes searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function Wishes({ searchParams }: Pick<PageProps<"/admin/wishes">, "searchParams">) {
  await requireStaff("manage_wishes");
  const params = await searchParams;
  const website =
    typeof params.website === "string" && /^\d{1,9}$/.test(params.website) ? params.website : null;
  const query = [listQuery(params, [statusFilter]), website && `website=${website}`]
    .filter(Boolean)
    .join("&");
  const { data: wishes, meta, websites } = await listWishes(query);
  const filters: SelectFilter[] = [
    statusFilter,
    {
      name: "website",
      label: "Website",
      all: "Any website",
      options: websites.map(({ id, birthday_person_name, slug }) => ({
        value: String(id),
        label: `${birthday_person_name} (${slug})`,
      })),
    },
  ];

  return (
    <>
      <FilterBar placeholder="Name or words" filters={filters} />
      {wishes.length > 0 ? (
        <WishList wishes={wishes} />
      ) : (
        <EmptyList
          filtered={query !== ""}
          title="No wishes yet"
          text="Messages from visitors wait here for approval before anyone else sees them."
        />
      )}
      <Pagination meta={meta} />
    </>
  );
}
