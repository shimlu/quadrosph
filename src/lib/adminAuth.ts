import crypto from 'node:crypto';
import { cookies } from 'next/headers';

export const ADMIN_COOKIE_NAME = 'mw_admin_session';
export const DEFAULT_ADMIN_PASSWORD = 'meridian-admin';
const SESSION_PAYLOAD = 'admin:v1';

export function getAdminPassword(): string {
  return process.env.ADMIN_PASSWORD || DEFAULT_ADMIN_PASSWORD;
}

export function isUsingDefaultPassword(): boolean {
  return !process.env.ADMIN_PASSWORD;
}

function getSecret(): string {
  return process.env.ADMIN_SESSION_SECRET || getAdminPassword();
}

export function signSessionToken(): string {
  const sig = crypto
    .createHmac('sha256', getSecret())
    .update(SESSION_PAYLOAD)
    .digest('hex');
  return `${SESSION_PAYLOAD}.${sig}`;
}

export function verifySessionToken(token?: string): boolean {
  if (!token) return false;
  const expected = signSessionToken();
  const a = Buffer.from(token);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const store = await cookies();
  const token = store.get(ADMIN_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

