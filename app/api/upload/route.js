import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';
import { isAdminAuthenticated } from '@/lib/auth';

export const dynamic = 'force-dynamic';

const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB
const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/gif',
]);

export async function POST(request) {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get('file');

    if (!file || typeof file === 'string') {
      return NextResponse.json({ error: 'No image file provided.' }, { status: 400 });
    }

    const mime = String(file.type || '').toLowerCase();
    if (mime && !ALLOWED_MIME_TYPES.has(mime)) {
      return NextResponse.json(
        { error: 'Unsupported file type. Only JPG, PNG, WebP, and GIF images are allowed.' },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    if (bytes.byteLength > MAX_UPLOAD_BYTES) {
      return NextResponse.json(
        { error: 'Image is too large. Maximum allowed size is 5 MB.' },
        { status: 413 }
      );
    }

    const buffer = Buffer.from(bytes);
    const apiKey = (process.env.IMGBB_API_KEY || '').trim();

    if (apiKey) {
      const base64Image = buffer.toString('base64');
      const imgbbForm = new URLSearchParams();
      imgbbForm.append('image', base64Image);

      const res = await fetch(`https://api.imgbb.com/1/upload?key=${encodeURIComponent(apiKey)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: imgbbForm.toString(),
      });

      const json = await res.json();
      if (!res.ok || !json?.success || !json?.data?.url) {
        return NextResponse.json(
          { error: json?.error?.message || 'ImgBB upload failed.' },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        url: json.data.url,
        storage: 'imgbb',
        message: 'Image uploaded to ImgBB successfully.',
      });
    }

    const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
    await fs.mkdir(uploadsDir, { recursive: true });

    const originalName = file.name || 'image.jpg';
    const ext = path.extname(originalName).replace(/[^a-zA-Z0-9.]/g, '') || '.jpg';
    const base = path
      .basename(originalName, path.extname(originalName))
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .slice(0, 40);
    const filename = `${Date.now()}-${base || 'upload'}${ext}`;
    const fullPath = path.join(uploadsDir, filename);

    await fs.writeFile(fullPath, buffer);

    return NextResponse.json({
      ok: true,
      url: `/uploads/${filename}`,
      storage: 'local',
      message:
        'IMGBB_API_KEY is not set — image saved locally to public/uploads/. Set IMGBB_API_KEY in .env.local for cloud image hosting.',
    });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || 'Image upload failed.' },
      { status: 500 }
    );
  }
}
