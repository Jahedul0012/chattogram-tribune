import { NextResponse } from 'next/server';
import {
  createContactMessage,
  deleteContactMessage,
  getContactMessages,
  updateContactMessageStatus,
} from '@/lib/data';
import { isAdminAuthenticated } from '@/lib/auth';

export const dynamic = 'force-dynamic';

const MAX_MSGS = 5;
const WINDOW_MS = 15 * 60 * 1000;
const globalRate = globalThis;
if (!globalRate._ctContactLimits) {
  globalRate._ctContactLimits = new Map();
}

function getClientIp(request) {
  const cfIp = (request.headers.get('cf-connecting-ip') || '').trim();
  if (cfIp) return cfIp;
  const realIp = (request.headers.get('x-real-ip') || '').trim();
  if (realIp) return realIp;
  const fwd = request.headers.get('x-forwarded-for') || '';
  return fwd.split(',')[0].trim() || 'unknown';
}

function checkContactLimit(ip) {
  const now = Date.now();
  if (globalRate._ctContactLimits.size > 300) {
    for (const [k, v] of globalRate._ctContactLimits.entries()) {
      if (now > v.resetAt) globalRate._ctContactLimits.delete(k);
    }
  }
  const rec = globalRate._ctContactLimits.get(ip);
  if (!rec || now > rec.resetAt) {
    globalRate._ctContactLimits.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return { blocked: false };
  }
  if (rec.count >= MAX_MSGS) {
    const waitMins = Math.max(1, Math.ceil((rec.resetAt - now) / 60000));
    return { blocked: true, waitMins };
  }
  rec.count += 1;
  globalRate._ctContactLimits.set(ip, rec);
  return { blocked: false };
}

export async function GET() {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }
  try {
    const messages = await getContactMessages();
    return NextResponse.json({ messages });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || 'Failed to load messages.' },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  const ip = getClientIp(request);
  const limit = checkContactLimit(ip);
  if (limit.blocked) {
    return NextResponse.json(
      { error: `Too many requests. Please wait ${limit.waitMins} minute(s) before sending another message.` },
      { status: 429 }
    );
  }

  try {
    const body = await request.json();
    // Silent honeypot check for bots
    if (body?.website && String(body.website).trim() !== '') {
      return NextResponse.json({ ok: true, id: 'accepted' }, { status: 201 });
    }

    const name = String(body?.name || '').trim();
    const email = String(body?.email || '').trim();
    const subject = String(body?.subject || '').trim();
    const message = String(body?.message || '').trim();

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: 'Please complete your name, email, subject, and message.' },
        { status: 400 }
      );
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Please provide a valid email address.' }, { status: 400 });
    }

    const saved = await createContactMessage({
      name,
      email,
      contactHandle: body?.contactHandle || '',
      serviceType: body?.serviceType || 'General Inquiry',
      subject,
      message,
    });

    return NextResponse.json({ ok: true, id: saved._id }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || 'Could not record your message. Please try again.' },
      { status: 500 }
    );
  }
}

export async function PATCH(request) {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }
  try {
    const body = await request.json();
    if (!body?.id) {
      return NextResponse.json({ error: 'Message ID is required.' }, { status: 400 });
    }
    const updated = await updateContactMessageStatus(body.id, body.status || 'read');
    if (!updated) {
      return NextResponse.json({ error: 'Message not found.' }, { status: 404 });
    }
    return NextResponse.json({ message: updated });
  } catch (err) {
    return NextResponse.json({ error: err.message || 'Update failed.' }, { status: 500 });
  }
}

export async function DELETE(request) {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) {
      return NextResponse.json({ error: 'Message ID is required.' }, { status: 400 });
    }
    const ok = await deleteContactMessage(id);
    if (!ok) {
      return NextResponse.json({ error: 'Message not found.' }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json({ error: err.message || 'Delete failed.' }, { status: 500 });
  }
}
