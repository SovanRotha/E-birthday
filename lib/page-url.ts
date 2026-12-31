import { env } from "./env";

/** The full address of a birthday website, as people share it. */
export const pageUrl = (slug: string): string => `${env.siteUrl}/birthday/${slug}`;
