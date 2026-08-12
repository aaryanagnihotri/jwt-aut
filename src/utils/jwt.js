// src/utils/jwt.js
//
// A minimal, dependency-free JWT implementation that runs entirely in the
// browser using the native Web Crypto API. It produces real
// header.payload.signature tokens (HS256) so the app demonstrates genuine
// JWT structure and verification without needing a backend server.
//
// NOTE: Signing happens client-side, so the "secret" below is necessarily
// visible in the bundle. That's fine for a demo/learning app; in a real
// product the signing (and secret) must live on a trusted server.

const SECRET = "demo-only-secret-do-not-use-in-production";

function base64UrlEncode(str) {
  return btoa(unescape(encodeURIComponent(str)))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

function base64UrlDecode(str) {
  let s = str.replace(/-/g, "+").replace(/_/g, "/");
  while (s.length % 4) s += "=";
  return decodeURIComponent(escape(atob(s)));
}

function bytesToBase64Url(bytes) {
  let binary = "";
  bytes.forEach((b) => (binary += String.fromCharCode(b)));
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function hmacSha256(message, secret) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const signature = await crypto.subtle.sign("HMAC", key, enc.encode(message));
  return bytesToBase64Url(new Uint8Array(signature));
}

/**
 * Create a signed JWT.
 * @param {object} payload - claims to embed (e.g. { sub, username, role })
 * @param {number} expiresInSeconds - token lifetime, default 1 hour
 */
export async function generateToken(payload, expiresInSeconds = 3600) {
  const header = { alg: "HS256", typ: "JWT" };
  const now = Math.floor(Date.now() / 1000);
  const fullPayload = { ...payload, iat: now, exp: now + expiresInSeconds };

  const encodedHeader = base64UrlEncode(JSON.stringify(header));
  const encodedPayload = base64UrlEncode(JSON.stringify(fullPayload));
  const signature = await hmacSha256(`${encodedHeader}.${encodedPayload}`, SECRET);

  return `${encodedHeader}.${encodedPayload}.${signature}`;
}

/** Decode a token's payload WITHOUT verifying the signature. */
export function decodeToken(token) {
  try {
    const [, payload] = token.split(".");
    return JSON.parse(base64UrlDecode(payload));
  } catch {
    return null;
  }
}

/** Verify a token's signature and expiry. Returns true/false. */
export async function verifyToken(token) {
  try {
    const [encodedHeader, encodedPayload, signature] = token.split(".");
    if (!encodedHeader || !encodedPayload || !signature) return false;

    const expectedSignature = await hmacSha256(
      `${encodedHeader}.${encodedPayload}`,
      SECRET
    );
    if (expectedSignature !== signature) return false;

    const payload = JSON.parse(base64UrlDecode(encodedPayload));
    if (payload.exp && Math.floor(Date.now() / 1000) > payload.exp) return false;

    return true;
  } catch {
    return false;
  }
}

/** Cheap synchronous expiry check (no signature check) for route guards. */
export function isTokenExpired(token) {
  const payload = decodeToken(token);
  if (!payload || !payload.exp) return true;
  return Math.floor(Date.now() / 1000) > payload.exp;
}
