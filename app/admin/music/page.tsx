import type { Metadata } from "next";
import { Suspense } from "react";
import { EmptyList } from "@/features/admin/empty-list";
import { FilterBar } from "@/features/admin/filter-bar";
import { type SelectFilter, listQuery } from "@/features/admin/filters";
import { AddSongButton } from "@/features/admin/music/add-song-button";
import { SongList } from "@/features/admin/music/song-list";
import { Pagination } from "@/features/admin/pagination";
import { listMusic } from "@/services/admin-data";

const filters: SelectFilter[] = [
  {
    name: "source",
    label: "Source",
    all: "Library and uploads",
    options: [
      { value: "library", label: "Library" },
      { value: "uploads", label: "Uploads by users" },
    ],
  },
  {
    name: "state",
    label: "State",
    all: "Active and inactive",
    options: [
      { value: "active", label: "Active" },
      { value: "inactive", label: "Inactive" },
    ],
  },
];

import { AdminHeading } from "@/features/admin/admin-heading";
import { ListSkeleton } from "@/features/admin/list-skeleton";
import { requireStaff } from "@/lib/auth";

export const metadata: Metadata = { title: "Music" };

export default function MusicPage({ searchParams }: PageProps<"/admin/music">) {
  return (
    <>
      <AdminHeading
        title="Music"
        text="Library songs are offered to everyone. Uploads belong to the person who added them."
        action={<AddSongButton />}
      />
      <Suspense fallback={<ListSkeleton />}>
        <Music searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function Music({ searchParams }: Pick<PageProps<"/admin/music">, "searchParams">) {
  await requireStaff("manage_music");
  const query = listQuery(await searchParams, filters);
  const { data: songs, meta } = await listMusic(query);

  return (
    <>
      <FilterBar placeholder="Title or artist" filters={filters} />
      {songs.length > 0 ? (
        <SongList songs={songs} />
      ) : (
        <EmptyList
          filtered={query !== ""}
          title="No songs yet"
          text="Add the first one, so people can choose music for their websites."
        />
      )}
      <Pagination meta={meta} />
    </>
  );
}
