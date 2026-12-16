import { NextResponse } from 'next/server';
import {
  ADMIN_COOKIE_NAME,
  getAdminPassword,
  isAdminAuthenticated,
  isAdminConfigured,
  signSessionToken,
} from '@/lib/adminAuth';

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  return NextResponse.json({
    authenticated,
    configured: isAdminConfigured(),
  });
}

export async function POST(request: Request) {
  try {
    const expected = getAdminPassword();
    if (!expected) {
      return NextResponse.json(
        { error: 'Admin password is not configured in environment variables.' },
        { status: 503 }
      );
    }

    const body = (await request.json()) as { password?: string };
    const provided = typeof body?.password === 'string' ? body.password : '';
    if (provided !== expected) {
      return NextResponse.json({ error: 'Invalid password' }, { status: 401 });
    }

    const token = signSessionToken();
    if (!token) {
      return NextResponse.json(
        { error: 'Admin session secret is not configured.' },
        { status: 503 }
      );
    }

    const res = NextResponse.json({ authenticated: true });
    res.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }
}

export async function DELETE() {
  const res = NextResponse.json({ authenticated: false });
  res.cookies.set(ADMIN_COOKIE_NAME, '', {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 0,
  });
  return res;
}
