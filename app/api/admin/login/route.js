import { NextResponse } from 'next/server';
import {
  ADMIN_COOKIE_NAME,
  createSessionToken,
  getAdminSession,
  verifyCredentials,
} from '@/lib/auth';
import { isDemoMode } from '@/lib/data';

export const dynamic = 'force-dynamic';

const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const globalRate = globalThis;
if (!globalRate._ctLoginAttempts) {
  globalRate._ctLoginAttempts = new Map();
}

function getClientIp(request) {
  const cfIp = (request.headers.get('cf-connecting-ip') || '').trim();
  if (cfIp) return cfIp;
  const realIp = (request.headers.get('x-real-ip') || '').trim();
  if (realIp) return realIp;
  const fwd = request.headers.get('x-forwarded-for') || request.headers.get('x-nf-client-connection-ip') || '';
  return fwd.split(',')[0].trim() || 'unknown';
}

function pruneExpiredAttempts(now) {
  if (globalRate._ctLoginAttempts.size < 200) return;
  for (const [k, v] of globalRate._ctLoginAttempts.entries()) {
    if (now > v.resetAt) globalRate._ctLoginAttempts.delete(k);
  }
}

function checkRateLimit(ip) {
  const now = Date.now();
  const record = globalRate._ctLoginAttempts.get(ip);
  if (!record || now > record.resetAt) {
    return { blocked: false, remaining: MAX_ATTEMPTS };
  }
  if (record.count >= MAX_ATTEMPTS) {
    const waitMins = Math.max(1, Math.ceil((record.resetAt - now) / 60000));
    return { blocked: true, waitMins };
  }
  return { blocked: false, remaining: MAX_ATTEMPTS - record.count };
}

function recordFailure(ip) {
  const now = Date.now();
  pruneExpiredAttempts(now);
  const record = globalRate._ctLoginAttempts.get(ip);
  if (!record || now > record.resetAt) {
    globalRate._ctLoginAttempts.set(ip, { count: 1, resetAt: now + WINDOW_MS });
  } else {
    record.count += 1;
    globalRate._ctLoginAttempts.set(ip, record);
  }
}

function clearFailures(ip) {
  globalRate._ctLoginAttempts.delete(ip);
}

export async function GET() {
  const session = getAdminSession();
  return NextResponse.json({
    authenticated: Boolean(session),
    user: session?.user || null,
    demoMode: isDemoMode(),
  });
}

export async function POST(request) {
  const ip = getClientIp(request);
  const rate = checkRateLimit(ip);
  if (rate.blocked) {
    return NextResponse.json(
      { error: `Too many failed login attempts. Try again in ${rate.waitMins} minute(s).` },
      { status: 429 }
    );
  }

  try {
    const body = await request.json();
    const username = String(body?.username || '').trim().slice(0, 100);
    const password = String(body?.password || '').trim().slice(0, 100);

    if (!verifyCredentials(username, password)) {
      recordFailure(ip);
      return NextResponse.json({ error: 'Invalid username or password.' }, { status: 401 });
    }

    clearFailures(ip);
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
