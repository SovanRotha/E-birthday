import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PlatformLogo } from "@/components/layout/platform-logo";
import { StatusPage } from "@/components/layout/status-page";
import { BirthdayExperience } from "@/features/birthday/birthday-experience";
import { defaultText } from "@/features/birthday/defaults";
import { pageCardUrl } from "@/features/sharing/page-card";
import { cardSize } from "@/features/sharing/share-card";
import { ApiError } from "@/lib/api/error";
import { getPublishedPage, isMaintenance } from "@/services/birthday-page-service";
import { getPlatform } from "@/services/platform-service";

/** Nothing to show before the page is there. A missing one gets its 404 in proxy.ts. */
export const instant = false;

/** The page, null when there is none, or the error that explains the maintenance. */
async function load(params: PageProps<"/birthday/[slug]">["params"]) {
  try {
    return await getPublishedPage((await params).slug);
  } catch (error) {
    if (isMaintenance(error)) return error;
    throw error;
  }
}

export async function generateMetadata({ params }: PageProps<"/birthday/[slug]">): Promise<Metadata> {
  const [page, platform] = await Promise.all([load(params), getPlatform()]);
  if (page instanceof ApiError) return { title: "Back soon" };
  if (!page) return { title: "Page not found", robots: { index: false } };

  const title = page.greeting_title ?? defaultText.greetingTitle(page.name);
  const description = `Someone made a birthday surprise for ${page.name}. Open it.`;

  const searchable = page.is_searchable && platform.seo_indexable;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `/birthday/${page.slug}` },
    robots: { index: searchable, follow: searchable },
    openGraph: {
      type: "website",
      siteName: platform.platform_name,
      url: `/birthday/${page.slug}`,
      title,
      description,
      images: [{ url: pageCardUrl(page), ...cardSize, alt: `A birthday surprise for ${page.name}` }],
    },
    twitter: { card: "summary_large_image" },
  };
}

export default async function BirthdayWebsitePage({ params }: PageProps<"/birthday/[slug]">) {
  const [page, platform] = await Promise.all([load(params), getPlatform()]);
  if (page instanceof ApiError) {
    return <StatusPage logo={<PlatformLogo />} title="Back soon" text={page.message} />;
  }
  if (!page) notFound();

  return <BirthdayExperience page={page} platformName={platform.platform_name} />;
}
