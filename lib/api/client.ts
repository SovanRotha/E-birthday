import { env } from "@/lib/env";
import { ApiError, errorFromResponse, unreachable } from "./error";

type Method = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

function csrfToken(): string | null {
  const match = document.cookie.match(/(?:^|;\s*)XSRF-TOKEN=([^;]+)/);
  return match ? decodeURIComponent(match[1]) : null;
}

async function send(path: string, init: RequestInit): Promise<Response> {
  try {
    return await fetch(`${env.apiUrl}${path}`, { ...init, credentials: "include" });
  } catch {
    throw unreachable();
  }
}

async function refreshCsrfToken(): Promise<void> {
  const response = await send("/sanctum/csrf-cookie", { method: "GET" });
  if (!response.ok) throw await errorFromResponse(response);
}

/**
 * Calls the API from the browser using the session cookie.
 *
 * A 419 means the CSRF token is stale (an expired session, or another Laravel
 * app on the same host replaced the cookie), so it is renewed once and retried.
 */
export async function apiRequest<T>(method: Method, path: string, body?: unknown): Promise<T> {
  // The browser writes the content type of a form itself, including its boundary.
  const isForm = body instanceof FormData;

  const attempt = () => {
    const token = csrfToken();
    return send(path, {
      method,
      headers: {
        Accept: "application/json",
        ...(body !== undefined && !isForm && { "Content-Type": "application/json" }),
        ...(token && { "X-XSRF-TOKEN": token }),
      },
      body: body === undefined ? undefined : isForm ? body : JSON.stringify(body),
    });
  };

  if (method !== "GET" && !csrfToken()) await refreshCsrfToken();

  let response = await attempt();
  if (response.status === 419) {
    await refreshCsrfToken();
    response = await attempt();
  }

  if (!response.ok) throw await errorFromResponse(response);
  return response.status === 204 ? (undefined as T) : ((await response.json()) as T);
}

export { ApiError };
