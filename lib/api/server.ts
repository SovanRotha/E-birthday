import "server-only";

import { cookies } from "next/headers";
import { env } from "@/lib/env";
import { apiBaseUrl } from "./base-url";
import { errorFromResponse, unreachable } from "./error";

async function get<T>(path: string, headers: Record<string, string>): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${apiBaseUrl}${path}`, {
      headers: { Accept: "application/json", ...headers },
      signal: AbortSignal.timeout(10_000),
    });
  } catch {
    throw unreachable();
  }

  if (!response.ok) throw await errorFromResponse(response);
  return (await response.json()) as T;
}

/** For data that is the same for everyone. Safe inside "use cache". */
export function publicGet<T>(path: string): Promise<T> {
  return get<T>(path, {});
}

/**
 * For data belonging to the visitor. Forwards their cookies, plus the Origin
 * header Laravel uses to recognise requests that carry a session.
 */
export async function sessionGet<T>(path: string): Promise<T> {
  const cookieHeader = (await cookies()).toString();
  return get<T>(path, { Cookie: cookieHeader, Origin: env.siteUrl });
}
