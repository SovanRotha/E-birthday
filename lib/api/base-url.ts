import { env } from "@/lib/env";

/** Address of the API as the Next.js server reaches it. */
export const apiBaseUrl = process.env.API_INTERNAL_URL?.replace(/\/+$/, "") || env.apiUrl;
