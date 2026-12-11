import { NextResponse } from 'next/server';
import { createCategory, deleteCategory, getCategories, isDemoMode } from '@/lib/data';
import { isAdminAuthenticated } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const categories = await getCategories();
    return NextResponse.json({ categories, demoMode: isDemoMode() });
  } catch (err) {
    return NextResponse.json({ error: err.message || 'Failed to fetch categories.' }, { status: 500 });
  }
}

export async function POST(request) {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }

  try {
    const body = await request.json();
    if (!body?.name || !String(body.name).trim()) {
      return NextResponse.json({ error: 'Category name is required.' }, { status: 400 });
    }
    const category = await createCategory(body);
    return NextResponse.json({ category, demoMode: isDemoMode() }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: err.message || 'Failed to create category.' }, { status: 500 });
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
      return NextResponse.json({ error: 'Category id or slug is required.' }, { status: 400 });
    }
    const ok = await deleteCategory(id);
    return NextResponse.json({ ok, demoMode: isDemoMode() });
  } catch (err) {
    return NextResponse.json({ error: err.message || 'Failed to delete category.' }, { status: 500 });
  }
}
