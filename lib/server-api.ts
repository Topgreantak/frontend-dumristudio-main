import { cookies } from "next/headers";
import { apiFetch, type ApiResult } from "./api-client";

/** Call the API from a Server Component, forwarding the browser's cookies. */
export async function api<T>(path: string, opts: { method?: string; body?: unknown } = {}): Promise<T> {
  const cookie = (await cookies()).toString();
  const { data } = await apiFetch<T>(path, { ...opts, cookie });
  return data;
}

/** Like `api`, but also returns the Set-Cookie so a Route Handler can forward it. */
export async function apiWithCookie<T>(path: string, opts: { method?: string; body?: unknown } = {}): Promise<ApiResult<T>> {
  const cookie = (await cookies()).toString();
  return apiFetch<T>(path, { ...opts, cookie });
}
