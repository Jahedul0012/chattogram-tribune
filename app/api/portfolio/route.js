import { NextResponse } from 'next/server';
import {
  createPortfolioProject,
  deletePortfolioProject,
  getPortfolioProjects,
  updatePortfolioProject,
} from '@/lib/data';
import { isAdminAuthenticated } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const projects = await getPortfolioProjects();
    return NextResponse.json({ projects });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || 'Failed to load portfolio projects.' },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }

  try {
    const body = await request.json();
    if (!body?.title || !String(body.title).trim()) {
      return NextResponse.json({ error: 'Project title is required.' }, { status: 400 });
    }
    const project = await createPortfolioProject(body);
    return NextResponse.json({ project }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || 'Failed to create project.' },
      { status: 500 }
    );
  }
}

export async function PUT(request) {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }

  try {
    const body = await request.json();
    if (!body?._id) {
      return NextResponse.json({ error: 'Project ID is required.' }, { status: 400 });
    }
    const project = await updatePortfolioProject(body._id, body);
    if (!project) {
      return NextResponse.json({ error: 'Project not found.' }, { status: 404 });
    }
    return NextResponse.json({ project });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || 'Failed to update project.' },
      { status: 500 }
    );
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
      return NextResponse.json({ error: 'Project ID is required.' }, { status: 400 });
    }
    const ok = await deletePortfolioProject(id);
    if (!ok) {
      return NextResponse.json({ error: 'Project not found.' }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || 'Failed to delete project.' },
      { status: 500 }
    );
  }
}
