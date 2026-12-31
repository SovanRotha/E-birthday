import { type NextRequest, NextResponse } from "next/server";
import { apiBaseUrl } from "@/lib/api/base-url";

export const config = { matcher: "/birthday/:slug" };

/**
 * Gives missing and unpublished birthday pages a real 404. The page itself is too late
 * for that: Next.js has already answered "200" by the time it knows. Any other problem
 * is left to the page, which can explain it.
 */
export async function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2];

  try {
    const { status } = await fetch(`${apiBaseUrl}/api/public/birthday/${slug}/exists`, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(3000),
    });
    // No route has this address, so Next.js answers with the not-found page.
    if (status === 404) return NextResponse.rewrite(new URL("/birthday/not/found", request.url));
  } catch {
    // The API can't be reached. The page says so.
  }
  return NextResponse.next();
}
