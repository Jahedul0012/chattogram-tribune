import { NextResponse } from 'next/server';
import { createArticle, getArticles, isDemoMode } from '@/lib/data';
import { isAdminAuthenticated } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category') || undefined;
    const district = searchParams.get('district') || undefined;
    const search = searchParams.get('q') || undefined;
    const sort = searchParams.get('sort') || 'latest';
    const includeDrafts = searchParams.get('all') === '1' && isAdminAuthenticated();

    const articles = await getArticles({ category, district, search, sort, includeDrafts });
    return NextResponse.json({ articles, demoMode: isDemoMode() });
  } catch (err) {
    return NextResponse.json({ error: err.message || 'Failed to fetch articles.' }, { status: 500 });
  }
}

export async function POST(request) {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }

  try {
    const body = await request.json();
    if (!body?.title || !String(body.title).trim()) {
      return NextResponse.json({ error: 'Article title is required.' }, { status: 400 });
    }
    const article = await createArticle(body);
    return NextResponse.json({ article, demoMode: isDemoMode() }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: err.message || 'Failed to create article.' }, { status: 500 });
  }
}
