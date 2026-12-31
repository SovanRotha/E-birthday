import type { Metadata } from "next";
import { Suspense } from "react";
import { EmptyList } from "@/features/admin/empty-list";
import { FilterBar } from "@/features/admin/filter-bar";
import { type SelectFilter, listQuery } from "@/features/admin/filters";
import { Pagination } from "@/features/admin/pagination";
import { UserList } from "@/features/admin/users/user-list";
import { listUsers } from "@/services/admin-data";

const filters: SelectFilter[] = [
  {
    name: "role",
    label: "Role",
    all: "Any role",
    options: [
      { value: "user", label: "User" },
      { value: "admin", label: "Admin" },
      { value: "super_admin", label: "Super admin" },
    ],
  },
  {
    name: "status",
    label: "Account",
    all: "Any account",
    options: [
      { value: "active", label: "Active" },
      { value: "inactive", label: "Deactivated" },
    ],
  },
];

import { AdminHeading } from "@/features/admin/admin-heading";
import { ListSkeleton } from "@/features/admin/list-skeleton";
import { requireStaff } from "@/lib/auth";

export const metadata: Metadata = { title: "Users" };

export default function UsersPage({ searchParams }: PageProps<"/admin/users">) {
  return (
    <>
      <AdminHeading title="Users" text="Everyone with an account." />
      <Suspense fallback={<ListSkeleton />}>
        <Users searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function Users({ searchParams }: Pick<PageProps<"/admin/users">, "searchParams">) {
  await requireStaff("manage_users");
  const query = listQuery(await searchParams, filters);
  const { data: users, meta } = await listUsers(query);

  return (
    <>
      <FilterBar placeholder="Name or email" filters={filters} />
      {users.length > 0 ? (
        <UserList users={users} />
      ) : (
        <EmptyList filtered={query !== ""} title="No users yet" text="New accounts appear here." />
      )}
      <Pagination meta={meta} />
    </>
  );
}
