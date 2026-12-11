import crypto from 'crypto';
import { cookies } from 'next/headers';

export const ADMIN_COOKIE_NAME = 'ct_admin_session';
const SESSION_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

function getAdminCredentials() {
  const user = (process.env.ADMIN_USER || 'admin').trim();
  const pass = (process.env.ADMIN_PASS || 'admin123').trim();
  return { user, pass };
}

function getSigningSecret() {
  const { user, pass } = getAdminCredentials();
  return crypto
    .createHash('sha256')
    .update(`chattogram-tribune:${user}:${pass}`)
    .digest('hex');
}

function safeEqual(a, b) {
  const hashA = crypto.createHash('sha256').update(String(a || '')).digest();
  const hashB = crypto.createHash('sha256').update(String(b || '')).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

export function verifyCredentials(username, password) {
  const { user, pass } = getAdminCredentials();
  return safeEqual(username, user) && safeEqual(password, pass);
}

export function createSessionToken(username) {
  const secret = getSigningSecret();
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
