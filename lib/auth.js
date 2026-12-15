import crypto from 'crypto';
import { cookies } from 'next/headers';

export const ADMIN_COOKIE_NAME = 'ct_admin_session';
const SESSION_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

function getAdminCredentials() {
  const envUser = (process.env.ADMIN_USER || '').trim();
  const envPass = (process.env.ADMIN_PASS || '').trim();
  if (process.env.NODE_ENV === 'production') {
    if (!envUser || !envPass) return null;
    return { user: envUser, pass: envPass };
  }
  return { user: envUser || 'admin', pass: envPass || 'admin123' };
}

function getSigningSecret() {
  const dedicated = (process.env.SESSION_SECRET || '').trim();
  if (dedicated.length >= 16) {
    return crypto.createHash('sha256').update(`jiht-session:${dedicated}`).digest('hex');
  }
  const creds = getAdminCredentials();
  if (!creds) return null;
  return crypto
    .createHash('sha256')
    .update(`chattogram-tribune:${creds.user}:${creds.pass}`)
    .digest('hex');
}

function safeEqual(a, b) {
  const hashA = crypto.createHash('sha256').update(String(a || '')).digest();
  const hashB = crypto.createHash('sha256').update(String(b || '')).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

export function verifyCredentials(username, password) {
  const creds = getAdminCredentials();
  if (!creds) return false;
  return safeEqual(username, creds.user) && safeEqual(password, creds.pass);
}

export function createSessionToken(username) {
  const secret = getSigningSecret();
  if (!secret) throw new Error('Admin credentials are not configured.');
  const payload = Buffer.from(
    JSON.stringify({ user: username, iat: Date.now(), exp: Date.now() + SESSION_MAX_AGE_MS })
  ).toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

export function verifySessionToken(token) {
  if (!token || typeof token !== 'string' || !token.includes('.')) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [payload, sig] = parts;
  const secret = getSigningSecret();
  if (!secret) return null;
  const expectedSig = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  if (!safeEqual(sig, expectedSig)) return null;
  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (parsed.exp && Date.now() > parsed.exp) return null;
    if (parsed.iat && Date.now() - parsed.iat > SESSION_MAX_AGE_MS) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function getAdminSession() {
  const cookieStore = cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export function isAdminAuthenticated() {
  return Boolean(getAdminSession());
}
