/** A failed API call. `message` is always safe to show to the visitor. */
export class ApiError extends Error {
  constructor(
    message: string,
    /** HTTP status, or 0 when the server could not be reached. */
    readonly status: number,
    /** First validation message per field. */
    readonly fields: Record<string, string> = {},
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export async function errorFromResponse(response: Response): Promise<ApiError> {
  const body: unknown = await response.json().catch(() => null);
  const { message, errors } = (body ?? {}) as {
    message?: string;
    errors?: Record<string, string[]>;
  };

  if (response.status === 422 && errors) {
    const fields = Object.fromEntries(
      Object.entries(errors).map(([field, messages]) => [field, messages[0]]),
    );
    return new ApiError(message ?? "Check the highlighted fields.", 422, fields);
  }

  if (response.status === 413) {
    return new ApiError("That file is too large.", 413);
  }

  if (response.status === 429) {
    const seconds = Number(response.headers.get("Retry-After"));
    const wait = seconds > 0 ? `${seconds} seconds` : "a minute";
    return new ApiError(`Too many attempts. Try again in ${wait}.`, 429);
  }

  // 502 and 503 carry messages written for people, such as "uploads are not set up".
  if ((response.status === 502 || response.status === 503) && message) {
    return new ApiError(message, response.status);
  }

  if (response.status >= 500 || !message) {
    return new ApiError("The server had a problem. Try again in a moment.", response.status);
  }

  return new ApiError(message, response.status);
}

export const unreachable = () =>
  new ApiError("Couldn't reach the server. Check your connection and try again.", 0);
