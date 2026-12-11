import { NextResponse } from 'next/server';
import { isDemoMode } from '@/lib/data';

export const dynamic = 'force-dynamic';

export async function GET() {
  return NextResponse.json({
    ok: true,
    version: '1.0.0',
    mode: isDemoMode() ? 'demo' : 'mongodb',
  });
}
