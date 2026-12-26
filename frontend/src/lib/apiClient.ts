import config from "@/config/env";
import type { ApiFieldError } from "@/types/api.types";

export class ApiError extends Error {
  readonly statusCode: number;
  readonly errors: ApiFieldError[];

  constructor(message: string, statusCode: number, errors: ApiFieldError[] = []) {
    super(message);
    this.name = "ApiError";
    this.statusCode = statusCode;
    this.errors = errors;
  }
}

type RequestOptions = {
  signal?: AbortSignal;
  query?: Record<string, string | undefined>;
};

// Return the complete JSON response so services can use endpoint-specific types.
async function request<T>(
  path: string,
  method: "GET" | "POST",
  options: RequestOptions = {},
  body?: unknown,
): Promise<T> {
  const url = new URL(config.NEXT_PUBLIC_API_BASE_URL + path);
  for (const [key, value] of Object.entries(options.query ?? {})) {
    if (value !== undefined) url.searchParams.set(key, value);
  }

  // Bound both the connection and response body read so a busy modal can recover.
  const timeout = AbortSignal.timeout(20_000);
  const init: RequestInit = {
    method,
    signal: options.signal ? AbortSignal.any([options.signal, timeout]) : timeout,
    cache: "no-store",
    headers: { Accept: "application/json" },
  };
  if (method === "POST") {
    init.headers = { ...init.headers, "Content-Type": "application/json" };
    init.body = JSON.stringify(body);
  }

  let response: Response | undefined;
  let payload;
  try {
    response = await fetch(url, init);
    payload = await response.json();
  } catch (error) {
    if (options.signal?.aborted) throw error;
    if (timeout.aborted) {
      const message = method === "POST"
        ? "We couldn't confirm creation. Refresh the list before submitting again."
        : "The server took too long to respond. Please try again.";
      throw new ApiError(message, 0);
    }
    if (response) throw new ApiError("The server returned an invalid response.", response.status);
    throw new ApiError("Unable to reach the server. Please try again.", 0);
  }

  if (!response.ok || payload?.success === false) {
    throw new ApiError(
      payload?.message || "The request failed. Please try again.",
      response.status,
      Array.isArray(payload?.errors) ? payload.errors : [],
    );
  }

  if (payload?.success !== true) {
    throw new ApiError("The server returned an invalid response.", response.status);
  }
  return payload;
}

export const apiClient = {
  get<T>(path: string, options?: RequestOptions) {
    return request<T>(path, "GET", options);
  },
  post<T>(path: string, body: unknown, options?: RequestOptions) {
    return request<T>(path, "POST", options, body);
  },
};
