import { NextResponse } from 'next/server';
import { connectDB, hasDatabase } from '@/lib/db';
import { Media } from '@/lib/models';

export const dynamic = 'force-dynamic';

export async function GET(request, { params }) {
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
    const total = buf.length;
    const contentType = doc.mime || 'image/jpeg';
    const range = request.headers.get('range');

    if (range && range.startsWith('bytes=')) {
      const [startStr, endStr] = range.replace(/bytes=/, '').split('-');
      const start = Math.max(0, parseInt(startStr, 10) || 0);
      const end = endStr ? Math.min(total - 1, parseInt(endStr, 10)) : total - 1;

      if (start >= total || start > end) {
        return new NextResponse(null, {
          status: 416,
          headers: { 'Content-Range': `bytes */${total}` },
        });
      }

      const chunk = buf.subarray(start, end + 1);
      return new NextResponse(chunk, {
        status: 206,
        headers: {
          'Content-Type': contentType,
          'Content-Range': `bytes ${start}-${end}/${total}`,
          'Accept-Ranges': 'bytes',
          'Content-Length': String(chunk.length),
          'Cache-Control': 'public, max-age=31536000, immutable',
          'X-Content-Type-Options': 'nosniff',
        },
      });
    }

    return new NextResponse(buf, {
      status: 200,
      headers: {
        'Content-Type': contentType,
        'Content-Length': String(total),
        'Accept-Ranges': 'bytes',
        'Cache-Control': 'public, max-age=31536000, immutable',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  } catch {
    return new NextResponse('Failed to load media', { status: 500 });
  }
}
