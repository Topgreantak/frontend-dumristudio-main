/**
 * Server-side client for api.dumri.in.th. Speaks the hybrid envelope so every
 * request/response is encrypted. Use only from Next.js server code (Server
 * Components, Route Handlers, Server Actions) — it needs the RSA public key and
 * forwards the httpOnly session cookie.
 */
import { openResponse, sealResponse, wrapKey, envToPem, type Envelope } from "./crypto";

const API_URL = process.env.API_URL ?? "http://localhost:4000";
const PUBLIC_KEY = process.env.RSA_PUBLIC_KEY ? envToPem(process.env.RSA_PUBLIC_KEY) : "";

export interface ApiResult<T> {
  data: T;
  /** Set-Cookie header from the API, forward it to the browser response. */
  setCookie: string | null;
}

export class ApiError extends Error {
  constructor(public status: number, message: string, public issues?: unknown) {
    super(message);
  }
}

export async function apiFetch<T = unknown>(
  path: string,
  opts: { method?: string; body?: unknown; cookie?: string } = {},
): Promise<ApiResult<T>> {
  if (!PUBLIC_KEY) throw new Error("RSA_PUBLIC_KEY env is not set for the web app");
  const { encKey, aesKey } = wrapKey(PUBLIC_KEY);

  const headers: Record<string, string> = { "x-enc-key": encKey, "content-type": "application/json" };
  if (opts.cookie) headers.cookie = opts.cookie;

  const res = await fetch(`${API_URL}${path}`, {
    method: opts.method ?? "GET",
    headers,
    body: opts.body !== undefined ? JSON.stringify(sealResponse(opts.body, aesKey)) : undefined,
    cache: "no-store",
  });

  const setCookie = res.headers.get("set-cookie");
  const json = (await res.json()) as unknown;

  if (!res.ok) {
    const err = json as { error?: string; issues?: unknown };
    throw new ApiError(res.status, err.error ?? "request failed", err.issues);
  }
  // successful responses are always sealed envelopes
  return { data: openResponse<T>(json as Envelope, aesKey), setCookie };
}
