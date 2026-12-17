import "server-only";

import type { z } from "zod";

import { getServerEnv } from "@/shared/config/env.server";

import { ApiError, type FieldErrors } from "./api-error";

/**
 * The only place that calls the backend (ADR 0013). Server only: nothing here
 * reaches the browser, and no token is sent because the public endpoints need none.
 */
const TIMEOUT_MS = 8_000;
/** Public content may be up to a minute old; saves a backend call per page view. */
const DEFAULT_REVALIDATE_SECONDS = 60;

/**
 * A slug taken from the URL, safe to put in a path. Anything else cannot name a
 * record, so it is a 404 without a request (blocks `..`, `/` and query injection).
 */
export function pathSegment(value: string): string {
  if (!/^[\p{L}\p{N}_-]{1,160}$/u.test(value)) {
    throw new ApiError({ status: 404, code: "NOT_FOUND", message: "Invalid identifier" });
  }
  return encodeURIComponent(value);
}

type ProblemBody = {
  status?: number;
  title?: string;
  detail?: string;
  errors?: { field?: string; message?: string }[];
};

async function toApiError(response: Response): Promise<ApiError> {
  let problem: ProblemBody = {};
  try {
    problem = (await response.json()) as ProblemBody;
  } catch {
    // Not JSON (a proxy error page, for example): the status is all we have.
  }

  // Backend validation answers 400; the UI treats field errors as 422.
  if (response.status === 400 && Array.isArray(problem.errors) && problem.errors.length > 0) {
    const fieldErrors: FieldErrors = {};
    for (const { field, message } of problem.errors) {
      if (field && message && !(field in fieldErrors)) fieldErrors[field] = message;
    }
    return new ApiError({ status: 422, code: "VALIDATION_ERROR", message: "Validation failed", fieldErrors });
  }

  return new ApiError({
    status: response.status,
    code: response.status === 404 ? "NOT_FOUND" : `HTTP_${response.status}`,
    message: problem.title ?? `Backend answered ${response.status}`,
  });
}

/**
 * GET `path` (starting with `/api/v1/`) and check the body against `schema`.
 * Throws `ApiError`: network or timeout 503, bad body 502, otherwise the backend's status.
 */
export async function backendGet<S extends z.ZodType>(
  path: string,
  schema: S,
  options: { query?: Record<string, string | undefined>; revalidate?: number } = {},
): Promise<z.output<S>> {
  const base = getServerEnv().API_BASE_URL;

  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(options.query ?? {})) {
    if (value) query.set(key, value);
  }
  const url = `${base.replace(/\/+$/, "")}${path}${query.size ? `?${query}` : ""}`;

  let response: Response;
  try {
    response = await fetch(url, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(TIMEOUT_MS),
      next: { revalidate: options.revalidate ?? DEFAULT_REVALIDATE_SECONDS },
    });
  } catch {
    // The message names the path only: a query could carry personal data later on.
    throw new ApiError({ status: 503, code: "BACKEND_UNREACHABLE", message: `Backend unreachable: ${path}` });
  }

  if (!response.ok) throw await toApiError(response);

  const parsed = schema.safeParse(await response.json().catch(() => undefined));
  if (!parsed.success) {
    throw new ApiError({ status: 502, code: "BAD_RESPONSE", message: `Unexpected response shape: ${path}` });
  }
  return parsed.data;
}
