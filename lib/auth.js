import crypto from 'crypto';
import { cookies } from 'next/headers';

export const ADMIN_COOKIE_NAME = 'ct_admin_session';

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

export function verifyCredentials(username, password) {
  const { user, pass } = getAdminCredentials();
  return username === user && password === pass;
}

export function createSessionToken(username) {
  const secret = getSigningSecret();
  const payload = Buffer.from(JSON.stringify({ user: username, iat: Date.now() })).toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

export function verifySessionToken(token) {
  if (!token || typeof token !== 'string' || !token.includes('.')) return null;
  const [payload, sig] = token.split('.');
  const secret = getSigningSecret();
  const expectedSig = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  if (sig !== expectedSig) return null;
  try {
    return JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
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
