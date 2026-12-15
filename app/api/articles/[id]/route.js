import { NextResponse } from 'next/server';
import { deleteArticle, getArticleById, isDemoMode, updateArticle } from '@/lib/data';
import { isAdminAuthenticated } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET(_request, { params }) {
  try {
    const article = await getArticleById(params.id);
    if (!article || (article.status === 'draft' && !isAdminAuthenticated())) {
      return NextResponse.json({ error: 'Article not found.' }, { status: 404 });
    }
    return NextResponse.json({ article });
  } catch (err) {
    return NextResponse.json({ error: err.message || 'Failed to fetch article.' }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const article = await updateArticle(params.id, body);
    if (!article) {
      return NextResponse.json({ error: 'Article not found.' }, { status: 404 });
    }
    return NextResponse.json({ article, demoMode: isDemoMode() });
  } catch (err) {
    return NextResponse.json({ error: err.message || 'Failed to update article.' }, { status: 500 });
  }
}

export async function PATCH(request, context) {
  return PUT(request, context);
}

export async function DELETE(_request, { params }) {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }

  try {
    const deleted = await deleteArticle(params.id);
    if (!deleted) {
      return NextResponse.json({ error: 'Article not found.' }, { status: 404 });
    }
    return NextResponse.json({ ok: true, demoMode: isDemoMode() });
  } catch (err) {
    return NextResponse.json({ error: err.message || 'Failed to delete article.' }, { status: 500 });
  }
}
