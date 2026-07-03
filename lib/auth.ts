import crypto from "node:crypto";

const COOKIE_NAME = "cvs_owner_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7;

function secret() {
  return process.env.ADMIN_SESSION_SECRET || "replace-this-before-production";
}

function sign(payload: string) {
  return crypto.createHmac("sha256", secret()).update(payload).digest("base64url");
}

export function createOwnerSession() {
  const expiresAt = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const payload = `owner.${expiresAt}`;
  return `${payload}.${sign(payload)}`;
}

export function isOwnerSession(value?: string) {
  if (!value) return false;
  const [role, expiresAtText, signature] = value.split(".");
  if (role !== "owner" || !expiresAtText || !signature) return false;
  const payload = `${role}.${expiresAtText}`;
  const expected = sign(payload);
  const receivedBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expected);
  if (receivedBuffer.length !== expectedBuffer.length) return false;
  return crypto.timingSafeEqual(receivedBuffer, expectedBuffer) && Number(expiresAtText) > Math.floor(Date.now() / 1000);
}

export function ownerCookie(value: string) {
  return { name: COOKIE_NAME, value, httpOnly: true, sameSite: "lax" as const, secure: process.env.NODE_ENV === "production", path: "/", maxAge: SESSION_TTL_SECONDS };
}

export const ownerCookieName = COOKIE_NAME;
