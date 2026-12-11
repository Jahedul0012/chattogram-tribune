import { NextResponse } from 'next/server';
import {
  ADMIN_COOKIE_NAME,
  createSessionToken,
  getAdminSession,
  verifyCredentials,
} from '@/lib/auth';
import { isDemoMode } from '@/lib/data';

export const dynamic = 'force-dynamic';

export async function GET() {
  const session = getAdminSession();
  return NextResponse.json({
    authenticated: Boolean(session),
    user: session?.user || null,
    demoMode: isDemoMode(),
  });
}

export async function POST(request) {
  try {
    const body = await request.json();
    const username = String(body?.username || '').trim();
    const password = String(body?.password || '').trim();

    if (!verifyCredentials(username, password)) {
      return NextResponse.json({ error: 'Invalid username or password.' }, { status: 401 });
    }

    const token = createSessionToken(username);
    const response = NextResponse.json({
      ok: true,
      user: username,
      demoMode: isDemoMode(),
    });

    response.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch {
    return NextResponse.json({ error: 'Invalid request payload.' }, { status: 400 });
  }
}
