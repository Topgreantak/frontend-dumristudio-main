/**
 * crypto — RSA + hybrid-envelope primitives (standalone copy per project).
 *
 * Two independent mechanisms:
 *
 * 1. Session token (replaces JWT). The server mints a token with its RSA
 *    *private* key via `privateEncrypt` and reads it back with `publicDecrypt`.
 *    Only the private-key holder can produce a valid token, so it cannot be
 *    forged even though the padding is one-way readable. Both keys live in the
 *    server env and never reach a browser.
 *
 * 2. Route envelope (hybrid encryption). The caller encrypts the JSON body with
 *    a one-shot AES-256-GCM key and wraps that key with the server's RSA public
 *    key (RSA-OAEP). The server unwraps the AES key, decrypts the request, and
 *    reuses the same AES key to encrypt the response — so the client never needs
 *    the private key to read the reply.
 */
import {
  constants,
  createCipheriv,
  createDecipheriv,
  generateKeyPairSync,
  privateDecrypt,
  privateEncrypt,
  publicDecrypt,
  publicEncrypt,
  randomBytes,
} from "node:crypto";

// ── key encoding ────────────────────────────────────────────────────────────
// PEM is multi-line and awkward in .env, so keys are stored base64-encoded.
export const pemToEnv = (pem: string) => Buffer.from(pem, "utf8").toString("base64");
export const envToPem = (b64: string) => Buffer.from(b64, "base64").toString("utf8");

export function generateRsaKeyPair(modulusLength = 2048) {
  const { publicKey, privateKey } = generateKeyPairSync("rsa", {
    modulusLength,
    publicKeyEncoding: { type: "spki", format: "pem" },
    privateKeyEncoding: { type: "pkcs8", format: "pem" },
  });
  return { publicKey, privateKey };
}

// ── session token (RSA, no JWT) ───────────────────────────────────────────────
export interface SessionPayload {
  /** user id */ u: string;
  /** role/rank */ r: string;
  /** expires at (epoch ms) */ e: number;
}

/** Mint a session token. Requires the private key — server only. */
export function signSession(payload: SessionPayload, privateKeyPem: string): string {
  const withNonce = { ...payload, n: randomBytes(6).toString("base64") };
  const data = Buffer.from(JSON.stringify(withNonce), "utf8");
  // privateEncrypt only supports PKCS1 padding; max ~245 bytes for RSA-2048.
  return privateEncrypt(privateKeyPem, data).toString("base64");
}

/** Read + validate a session token. Returns null if invalid or expired. */
export function readSession(token: string, publicKeyPem: string): SessionPayload | null {
  try {
    const raw = publicDecrypt(publicKeyPem, Buffer.from(token, "base64"));
    const obj = JSON.parse(raw.toString("utf8")) as SessionPayload;
    if (!obj || typeof obj.u !== "string" || typeof obj.e !== "number") return null;
    if (Date.now() > obj.e) return null;
    return { u: obj.u, r: obj.r, e: obj.e };
  } catch {
    return null;
  }
}

// ── route envelope (hybrid AES-GCM + RSA-OAEP) ────────────────────────────────
export interface Envelope {
  /** RSA-OAEP-wrapped AES key, base64 (omitted on responses) */ k?: string;
  /** AES-GCM iv, base64 */ iv: string;
  /** AES-GCM auth tag, base64 */ t: string;
  /** ciphertext, base64 */ d: string;
}

const OAEP = { padding: constants.RSA_PKCS1_OAEP_PADDING, oaepHash: "sha256" } as const;

function aesEncrypt(aesKey: Buffer, plaintext: Buffer): Omit<Envelope, "k"> {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", aesKey, iv);
  const ct = Buffer.concat([cipher.update(plaintext), cipher.final()]);
  return { iv: iv.toString("base64"), t: cipher.getAuthTag().toString("base64"), d: ct.toString("base64") };
}

function aesDecrypt(aesKey: Buffer, env: Omit<Envelope, "k">): Buffer {
  const decipher = createDecipheriv("aes-256-gcm", aesKey, Buffer.from(env.iv, "base64"));
  decipher.setAuthTag(Buffer.from(env.t, "base64"));
  return Buffer.concat([decipher.update(Buffer.from(env.d, "base64")), decipher.final()]);
}

/**
 * Header-based key exchange, used when the body may be empty (e.g. GET).
 * The client sends `wrapKey().encKey` in a header and encrypts any body with
 * `sealResponse(body, aesKey)`; the server reads it back with `openResponse`.
 */
export function wrapKey(publicKeyPem: string): { encKey: string; aesKey: Buffer } {
  const aesKey = randomBytes(32);
  const encKey = publicEncrypt({ key: publicKeyPem, ...OAEP }, aesKey).toString("base64");
  return { encKey, aesKey };
}

export function unwrapKey(encKey: string, privateKeyPem: string): Buffer {
  return privateDecrypt({ key: privateKeyPem, ...OAEP }, Buffer.from(encKey, "base64"));
}

/** Client side: wrap a request body. Keep the returned aesKey to open the reply. */
export function wrapRequest(payload: unknown, publicKeyPem: string): { envelope: Envelope; aesKey: Buffer } {
  const aesKey = randomBytes(32);
  const body = aesEncrypt(aesKey, Buffer.from(JSON.stringify(payload), "utf8"));
  const k = publicEncrypt({ key: publicKeyPem, ...OAEP }, aesKey).toString("base64");
  return { envelope: { k, ...body }, aesKey };
}

/** Server side: unwrap a request. Reuse the returned aesKey to seal the reply. */
export function unwrapRequest<T = unknown>(envelope: Envelope, privateKeyPem: string): { payload: T; aesKey: Buffer } {
  if (!envelope.k) throw new Error("envelope missing wrapped key");
  const aesKey = privateDecrypt({ key: privateKeyPem, ...OAEP }, Buffer.from(envelope.k, "base64"));
  const pt = aesDecrypt(aesKey, envelope);
  return { payload: JSON.parse(pt.toString("utf8")) as T, aesKey };
}

/** Server side: encrypt a response with the request's AES key. */
export function sealResponse(payload: unknown, aesKey: Buffer): Envelope {
  return aesEncrypt(aesKey, Buffer.from(JSON.stringify(payload), "utf8"));
}

/** Client side: decrypt a response with the AES key kept from wrapRequest. */
export function openResponse<T = unknown>(envelope: Envelope, aesKey: Buffer): T {
  return JSON.parse(aesDecrypt(aesKey, envelope).toString("utf8")) as T;
}
