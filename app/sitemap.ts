import type { MetadataRoute } from "next";
import { env } from "@/lib/env";
import { pageUrl } from "@/lib/page-url";
import { getPlatform } from "@/services/platform-service";
import { getListedPages } from "@/services/sitemap-service";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [platform, pages] = await Promise.all([getPlatform(), getListedPages()]);
  if (!platform.seo_indexable) return [];

  return [
    { url: env.siteUrl },
    ...pages.map(({ slug, updated_at }) => ({ url: pageUrl(slug), lastModified: updated_at })),
  ];
}
