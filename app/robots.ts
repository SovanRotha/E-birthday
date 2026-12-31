import type { MetadataRoute } from "next";
import { env } from "@/lib/env";

/**
 * Birthday pages stay open to every robot: the ones that must not be listed say so
 * themselves, which a robot only sees when it may read them. Blocking them here would
 * also break the previews of shared links.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/dashboard", "/preview"] },
    sitemap: `${env.siteUrl}/sitemap.xml`,
  };
}
