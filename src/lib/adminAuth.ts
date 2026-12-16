import crypto from 'node:crypto';
import { cookies } from 'next/headers';

export const ADMIN_COOKIE_NAME = 'quadros_admin_session';
const SESSION_PAYLOAD = 'quadros-admin:v1';

export function getAdminPassword(): string | null {
  const pwd = process.env.ADMIN_PASSWORD?.trim();
  return pwd ? pwd : null;
}

export function isAdminConfigured(): boolean {
  return getAdminPassword() !== null;
}

function getSecret(): string | null {
  const pwd = getAdminPassword();
  if (!pwd) return null;
  return process.env.ADMIN_SESSION_SECRET?.trim() || pwd;
}

export function signSessionToken(): string | null {
  const secret = getSecret();
  if (!secret) return null;
  const sig = crypto
    .createHmac('sha256', secret)
    .update(SESSION_PAYLOAD)
    .digest('hex');
  return `${SESSION_PAYLOAD}.${sig}`;
}

export function verifySessionToken(token?: string): boolean {
  if (!token) return false;
  const expected = signSessionToken();
  if (!expected) return false;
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
