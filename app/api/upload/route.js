import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';
import { isAdminAuthenticated } from '@/lib/auth';
import { connectDB, hasDatabase } from '@/lib/db';
import { Media } from '@/lib/models';

export const dynamic = 'force-dynamic';

const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB
const MAX_VIDEO_BYTES = 12 * 1024 * 1024; // 12 MB (fits safely inside MongoDB 16 MB BSON limit)

const ALLOWED_IMAGE_MIMES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/gif',
]);

const ALLOWED_VIDEO_MIMES = new Set([
  'video/mp4',
  'video/webm',
  'video/quicktime',
  'video/ogg',
]);

function inferMime(file) {
  const raw = String(file.type || '').toLowerCase().trim();
  if (raw) return raw;
  const name = String(file.name || '').toLowerCase();
  if (name.endsWith('.mp4')) return 'video/mp4';
  if (name.endsWith('.webm')) return 'video/webm';
  if (name.endsWith('.mov')) return 'video/quicktime';
  if (name.endsWith('.ogv') || name.endsWith('.ogg')) return 'video/ogg';
  if (name.endsWith('.png')) return 'image/png';
  if (name.endsWith('.webp')) return 'image/webp';
  if (name.endsWith('.gif')) return 'image/gif';
  return 'image/jpeg';
}

function matchesMagicBytes(buf, mime) {
  if (!buf || buf.length < 12) return false;
  if (mime === 'image/jpeg' || mime === 'image/jpg') {
    return buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
  }
  if (mime === 'image/png') {
    return buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47;
  }
  if (mime === 'image/gif') {
    return buf[0] === 0x47 && buf[1] === 0x49 && buf[2] === 0x46 && buf[3] === 0x38;
  }
  if (mime === 'image/webp') {
    return buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP';
  }
  if (mime === 'video/mp4' || mime === 'video/quicktime') {
    return buf.toString('ascii', 4, 8) === 'ftyp';
  }
  if (mime === 'video/webm') {
    return buf[0] === 0x1a && buf[1] === 0x45 && buf[2] === 0xdf && buf[3] === 0xa3;
  }
  if (mime === 'video/ogg') {
    return buf.toString('ascii', 0, 4) === 'OggS';
  }
  return false;
}

export async function POST(request) {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get('file');

    if (!file || typeof file === 'string') {
      return NextResponse.json({ error: 'No file provided.' }, { status: 400 });
    }

    const mime = inferMime(file);
    const isImage = ALLOWED_IMAGE_MIMES.has(mime);
    const isVideo = ALLOWED_VIDEO_MIMES.has(mime);

    if (!isImage && !isVideo) {
      return NextResponse.json(
        {
          error:
            'Unsupported file type. Allowed: JPG, PNG, WebP, GIF images or MP4, WebM, MOV videos.',
        },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const maxBytes = isVideo ? MAX_VIDEO_BYTES : MAX_IMAGE_BYTES;
    if (bytes.byteLength > maxBytes) {
      return NextResponse.json(
        {
          error: isVideo
            ? 'Video is too large. Direct upload limit is 12 MB (for larger videos, paste a YouTube or direct video link).'
            : 'Image is too large. Maximum allowed size is 5 MB.',
        },
        { status: 413 }
      );
    }

    const buffer = Buffer.from(bytes);
    if (!matchesMagicBytes(buffer, mime)) {
      return NextResponse.json(
        { error: 'Invalid or corrupted file signature. File content does not match declared type.' },
        { status: 400 }
      );
    }

    // Primary reliable storage: MongoDB Media collection
    if (hasDatabase()) {
      await connectDB();
      const saved = await Media.create({
        filename: String(file.name || (isVideo ? 'video.mp4' : 'upload.jpg')).slice(0, 120),
        mime,
        data: buffer,
      });
      return NextResponse.json({
        ok: true,
        url: `/api/media/${saved._id}`,
        kind: isVideo ? 'video' : 'image',
        mime,
        storage: 'mongodb',
        message: isVideo ? 'Video uploaded successfully.' : 'Image uploaded successfully.',
      });
    }

    // Secondary: ImgBB for images when no MongoDB is configured
    const apiKey = (process.env.IMGBB_API_KEY || '').trim();
    if (isImage && apiKey) {
      const base64Image = buffer.toString('base64');
      const imgbbForm = new URLSearchParams();
      imgbbForm.append('image', base64Image);

      const res = await fetch(`https://api.imgbb.com/1/upload?key=${encodeURIComponent(apiKey)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: imgbbForm.toString(),
      });

      const raw = await res.text();
      let json = null;
      try {
        json = JSON.parse(raw);
      } catch {
        json = null;
      }

      if (!res.ok || !json?.success || !json?.data?.url) {
        return NextResponse.json(
          { error: json?.error?.message || 'ImgBB upload failed.' },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        url: json.data.url,
        kind: 'image',
        mime,
        storage: 'imgbb',
        message: 'Image uploaded to ImgBB successfully.',
      });
    }

    // Local filesystem fallback for dev without DB
    const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
    await fs.mkdir(uploadsDir, { recursive: true });

    const originalName = file.name || (isVideo ? 'video.mp4' : 'image.jpg');
    const ext =
      path.extname(originalName).replace(/[^a-zA-Z0-9.]/g, '') || (isVideo ? '.mp4' : '.jpg');
    const base =
      path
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
      kind: isVideo ? 'video' : 'image',
      mime,
      storage: 'local',
      message: isVideo ? 'Video saved locally.' : 'Image saved locally to public/uploads/.',
    });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || 'Media upload failed.' },
      { status: 500 }
    );
  }
}
