import type { Metadata } from "next";
import { Suspense } from "react";
import { EmptyList } from "@/features/admin/empty-list";
import { FilterBar } from "@/features/admin/filter-bar";
import { type SelectFilter, listQuery } from "@/features/admin/filters";
import { MediaGrid } from "@/features/admin/media/media-grid";
import { MediaUploader } from "@/features/admin/media/media-uploader";
import { purposeNames, typeNames } from "@/features/admin/media/names";
import { Pagination } from "@/features/admin/pagination";
import { listMedia } from "@/services/admin-data";

const asOptions = (names: Record<string, string>) =>
  Object.entries(names).map(([value, label]) => ({ value, label }));

const filters: SelectFilter[] = [
  { name: "type", label: "Type", all: "Any type", options: asOptions(typeNames) },
  { name: "purpose", label: "Collection", all: "Any collection", options: asOptions(purposeNames) },
];

import { AdminHeading } from "@/features/admin/admin-heading";
import { ListSkeleton } from "@/features/admin/list-skeleton";
import { requireStaff } from "@/lib/auth";

export const metadata: Metadata = { title: "Media" };

export default function MediaPage({ searchParams }: PageProps<"/admin/media">) {
  return (
    <>
      <AdminHeading
        title="Media"
        text="Every file on the platform: photos of birthday websites, and the platform's own library."
      />
      <Suspense fallback={<ListSkeleton />}>
        <Media searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function Media({ searchParams }: Pick<PageProps<"/admin/media">, "searchParams">) {
  await requireStaff("manage_media");
  const params = await searchParams;
  const folder = typeof params.folder === "string" ? params.folder.slice(0, 60) : "";
  const query = new URLSearchParams(listQuery(params, filters));
  if (folder) query.set("folder", folder);
  const { data: media, meta, folders } = await listMedia(query.toString());
  const folderFilter: SelectFilter = {
    name: "folder",
    label: "Folder",
    all: "Any folder",
    options: folders.map((name) => ({ value: name, label: name })),
  };

  return (
    <>
      <MediaUploader folders={folders} />
      <FilterBar placeholder="File, folder or website" filters={[...filters, folderFilter]} />
      {media.length > 0 ? (
        <MediaGrid media={media} folders={folders} />
      ) : (
        <EmptyList
          filtered={query.size > 0}
          title="No files yet"
          text="Uploaded photos, videos and songs appear here."
        />
      )}
      <Pagination meta={meta} />
    </>
  );
}
