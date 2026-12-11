import { NextResponse } from 'next/server';
import { getSettings, isDemoMode, updateSettings } from '@/lib/data';
import { isAdminAuthenticated } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const settings = await getSettings();
    return NextResponse.json({ settings, demoMode: isDemoMode() });
  } catch (err) {
    return NextResponse.json({ error: err.message || 'Failed to load settings.' }, { status: 500 });
  }
}

export async function PUT(request) {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const settings = await updateSettings(body);
    return NextResponse.json({ settings, demoMode: isDemoMode() });
  } catch (err) {
    return NextResponse.json({ error: err.message || 'Failed to update settings.' }, { status: 500 });
  }
}
