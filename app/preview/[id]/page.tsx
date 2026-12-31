import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BirthdayExperience } from "@/features/birthday/birthday-experience";
import { requireUser } from "@/lib/auth";
import { getPagePreview } from "@/services/birthday-page-service";
import { getPlatform } from "@/services/platform-service";

export const metadata: Metadata = { title: "Preview", robots: { index: false } };
export const instant = false;

export default async function PreviewPage({ params }: PageProps<"/preview/[id]">) {
  await requireUser();
  const { id } = await params;
  const [page, platform] = await Promise.all([getPagePreview(id), getPlatform()]);
  if (!page) notFound();

  return (
    <>
      <BirthdayExperience page={page} platformName={platform.platform_name} isPreview />
      <Link
        href={`/dashboard/websites/${id}`}
        className="fixed top-3 left-3 z-40 inline-flex min-h-11 items-center rounded-full bg-black/75 px-5 text-sm font-medium text-white backdrop-blur-sm hover:bg-black"
      >
        Preview: back to editing
      </Link>
    </>
  );
}
