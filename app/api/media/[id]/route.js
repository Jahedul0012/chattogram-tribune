import { NextResponse } from 'next/server';
import { connectDB, hasDatabase } from '@/lib/db';
import { Media } from '@/lib/models';

export const dynamic = 'force-dynamic';

export async function GET(_request, { params }) {
  try {
    const id = String(params?.id || '').trim();
    if (!id || !/^[a-fA-F0-9]{24}$/.test(id)) {
      return new NextResponse('Not found', { status: 404 });
    }
    if (!hasDatabase()) {
      return new NextResponse('Database unavailable', { status: 503 });
    }

    await connectDB();
    const doc = await Media.findById(id).lean();
    if (!doc || !doc.data) {
      return new NextResponse('Not found', { status: 404 });
    }

    const buf = Buffer.isBuffer(doc.data)
      ? doc.data
      : Buffer.from(doc.data.buffer || doc.data);

    return new NextResponse(buf, {
      status: 200,
      headers: {
        'Content-Type': doc.mime || 'image/jpeg',
        'Cache-Control': 'public, max-age=31536000, immutable',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  } catch {
    return new NextResponse('Failed to load image', { status: 500 });
  }
}
