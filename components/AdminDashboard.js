'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  FileText,
  FolderPlus,
  LogOut,
  Palette,
  Pencil,
  Plus,
  Save,
  Settings,
  Trash2,
  Upload,
  ExternalLink,
  AlertCircle,
  CheckCircle2,
  Lock,
  Eye,
  Inbox,
  Mail,
} from 'lucide-react';
import { DISTRICTS } from '@/lib/demo';
import { resolveThemeConfig } from '@/lib/themes';
import AdminThemePanel from './AdminThemePanel';
import NewsImage from './NewsImage';

function toDateTimeLocal(dateInput) {
  const d = dateInput ? new Date(dateInput) : new Date();
  if (Number.isNaN(d.getTime())) return '';
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function formatAdminDate(dateInput) {
  if (!dateInput) return '—';
  const d = new Date(dateInput);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

const EMPTY_ARTICLE = {
  _id: '',
  title: '',
  slug: '',
  category: 'chattogram',
  district: 'Chattogram',
  author: 'Tribune Desk',
  excerpt: '',
  body: '',
  featuredImage: '',
  videoUrl: '',
  imageCaption: '',
  featured: false,
  lead: false,
  status: 'published',
  publishedAt: '',
};

export default function AdminDashboard({ initialAuthenticated, initialDemoMode }) {
  const router = useRouter();
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [demoMode, setDemoMode] = useState(initialDemoMode);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const [tab, setTab] = useState('articles');
  const [articles, setArticles] = useState([]);
  const [categories, setCategories] = useState([]);
  const [portfolioProjects, setPortfolioProjects] = useState([]);
  const [messages, setMessages] = useState([]);
  const [settings, setSettings] = useState({});
  const [loadingData, setLoadingData] = useState(false);
  const [savingSettings, setSavingSettings] = useState(false);

  const [articleForm, setArticleForm] = useState(EMPTY_ARTICLE);
  const [editingId, setEditingId] = useState(null);
  const [showArticleForm, setShowArticleForm] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadNotice, setUploadNotice] = useState('');
  const [videoUploading, setVideoUploading] = useState(false);
  const [videoNotice, setVideoNotice] = useState('');
  const [avatarUploading, setAvatarUploading] = useState(false);
  const [avatarNotice, setAvatarNotice] = useState('');

  const [catForm, setCatForm] = useState({ name: '', slug: '', description: '', order: 15 });
  const [projForm, setProjForm] = useState({
    _id: '',
    title: '',
    category: 'Web & Tools',
    description: '',
    screenshotUrl: '',
    liveUrl: '',
    githubUrl: '',
    techStack: '',
    order: 0,
  });
  const [projUploading, setProjUploading] = useState(false);
  const [statusMessage, setStatusMessage] = useState({ type: '', text: '' });

  const notify = (type, text) => {
    setStatusMessage({ type, text });
    setTimeout(() => {
      setStatusMessage((prev) => (prev.text === text ? { type: '', text: '' } : prev));
    }, 5000);
  };

  const loadAll = useCallback(async () => {
    setLoadingData(true);
    try {
      const [artRes, catRes, setRes, portRes, msgRes] = await Promise.all([
        fetch('/api/articles?all=1', { cache: 'no-store' }),
        fetch('/api/categories', { cache: 'no-store' }),
        fetch('/api/settings', { cache: 'no-store' }),
        fetch('/api/portfolio', { cache: 'no-store' }),
        fetch('/api/contact', { cache: 'no-store' }),
      ]);
      if (artRes.ok) {
        const d = await artRes.json();
        setArticles(d.articles || []);
        setDemoMode(Boolean(d.demoMode));
      }
      if (catRes.ok) {
        const d = await catRes.json();
        setCategories(d.categories || []);
      }
      if (setRes.ok) {
        const d = await setRes.json();
        setSettings(d.settings || {});
      }
      if (portRes.ok) {
        const d = await portRes.json();
        setPortfolioProjects(d.projects || []);
      }
      if (msgRes.ok) {
        const d = await msgRes.json();
        setMessages(d.messages || []);
      }
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    if (authenticated) {
      loadAll();
    }
  }, [authenticated, loadAll]);

  async function handleLogin(e) {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || 'Login failed.');
      } else {
        setAuthenticated(true);
        setDemoMode(Boolean(data.demoMode));
        setPassword('');
      }
    } catch {
      setAuthError('Network error while signing in.');
    } finally {
      setAuthLoading(false);
    }
  }

  async function handleLogout() {
    await fetch('/api/admin/logout', { method: 'POST' });
    setAuthenticated(false);
    setArticles([]);
  }

  function startCreateArticle() {
    setEditingId(null);
    setArticleForm({ ...EMPTY_ARTICLE, publishedAt: toDateTimeLocal(new Date()) });
    setUploadNotice('');
    setVideoNotice('');
    setShowArticleForm(true);
  }

  function startEditArticle(art) {
    setEditingId(art._id);
    setArticleForm({
      _id: art._id,
      title: art.title || '',
      slug: art.slug || '',
      category: art.category || 'chattogram',
      district: art.district || 'Chattogram',
      author: art.author || 'Tribune Desk',
      excerpt: art.excerpt || '',
      body: art.body || '',
      featuredImage: art.featuredImage || '',
      videoUrl: art.videoUrl || '',
      imageCaption: art.imageCaption || '',
      featured: Boolean(art.featured),
      lead: Boolean(art.lead),
      status: art.status || 'published',
      publishedAt: toDateTimeLocal(art.publishedAt),
    });
    setUploadNotice('');
    setVideoNotice('');
    setShowArticleForm(true);
  }

  async function handleImageUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setUploadNotice('');
    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await fetch('/api/upload', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) {
        setUploadNotice(data.error || 'Upload failed.');
      } else {
        setArticleForm((prev) => ({ ...prev, featuredImage: data.url }));
        setUploadNotice(data.message || 'Image uploaded.');
      }
    } catch {
      setUploadNotice('Network error while uploading image.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  }

  async function handleVideoUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setVideoUploading(true);
    setVideoNotice('');
    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await fetch('/api/upload', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) {
        setVideoNotice(data.error || 'Video upload failed.');
      } else {
        setArticleForm((prev) => ({ ...prev, videoUrl: data.url }));
        setVideoNotice(data.message || 'Video uploaded successfully.');
      }
    } catch {
      setVideoNotice('Network error while uploading video.');
    } finally {
      setVideoUploading(false);
      e.target.value = '';
    }
  }

  async function handleAvatarUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setAvatarUploading(true);
    setAvatarNotice('');
    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await fetch('/api/upload', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) {
        setAvatarNotice(data.error || 'Upload failed.');
      } else {
        setSettings((prev) => ({ ...prev, founderAvatar: data.url }));
        setAvatarNotice('Profile photo uploaded! Click Save Settings to apply.');
      }
    } catch {
      setAvatarNotice('Network error while uploading profile photo.');
    } finally {
      setAvatarUploading(false);
      e.target.value = '';
    }
  }

  async function handleSaveArticle(e) {
    e.preventDefault();
    const method = editingId ? 'PUT' : 'POST';
    const url = editingId ? `/api/articles/${encodeURIComponent(editingId)}` : '/api/articles';

    const payload = {
      ...articleForm,
      publishedAt: articleForm.publishedAt
        ? new Date(articleForm.publishedAt).toISOString()
        : undefined,
    };

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) {
      notify('error', data.error || 'Could not save article.');
      return;
    }

    notify('success', editingId ? 'Article updated.' : 'Article created.');
    setShowArticleForm(false);
    setEditingId(null);
    await loadAll();
    router.refresh();
  }

  async function handleDeleteArticle(id) {
    if (!window.confirm('Delete this article permanently?')) return;
    const res = await fetch(`/api/articles/${encodeURIComponent(id)}`, { method: 'DELETE' });
    if (res.ok) {
      notify('success', 'Article deleted.');
      await loadAll();
      router.refresh();
    } else {
      notify('error', 'Failed to delete article.');
    }
  }

  async function handleCreateCategory(e) {
    e.preventDefault();
    const res = await fetch('/api/categories', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(catForm),
    });
    const data = await res.json();
    if (!res.ok) {
      notify('error', data.error || 'Could not create category.');
      return;
    }
    setCatForm({ name: '', slug: '', description: '', order: 15 });
    notify('success', `Category "${data.category?.name}" created.`);
    await loadAll();
    router.refresh();
  }

  async function handleDeleteCategory(idOrSlug) {
    if (!window.confirm('Delete this category?')) return;
    const res = await fetch(`/api/categories?id=${encodeURIComponent(idOrSlug)}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      notify('success', 'Category deleted.');
      await loadAll();
      router.refresh();
    } else {
      notify('error', 'Failed to delete category.');
    }
  }

  async function handleSaveSettings(e) {
    e.preventDefault();
    setSavingSettings(true);
    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      });
      const data = await res.json();
      if (!res.ok) {
        notify('error', data.error || 'Failed to save settings.');
        return;
      }
      const nextSettings = data.settings || settings;
      setSettings(nextSettings);
      const resolved = resolveThemeConfig(nextSettings);
      const root = document.documentElement;
      root.style.setProperty('--accent', resolved.accent);
      root.style.setProperty('--accent-dark', resolved.accentDark);
      root.setAttribute('data-theme-preset', resolved.preset);
      root.setAttribute('data-card-style', resolved.cardStyle);
      notify('success', 'Settings & theme applied across the site.');
      router.refresh();
    } finally {
      setSavingSettings(false);
    }
  }

  if (!authenticated) {
    return (
      <div className="max-w-md mx-auto px-4 py-14">
        <div className="jannah-card border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6 sm:p-8 shadow-sm">
          <div className="flex items-center gap-2.5 mb-2">
            <Lock className="w-5 h-5 text-[var(--accent)]" />
            <h1 className="font-serif text-2xl font-extrabold text-slate-900 dark:text-white">
              Newsroom Admin Login
            </h1>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 mb-6">
            Sign in with your administrator credentials configured via environment variables.
          </p>

          {authError && (
            <div className="mb-4 flex items-center gap-2 bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-xs px-3 py-2 rounded">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{authError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="admin-user" className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                Username
              </label>
              <input
                id="admin-user"
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded px-3 py-2 text-sm focus:outline-none focus:border-[var(--accent)]"
                placeholder="admin"
              />
            </div>
            <div>
              <label htmlFor="admin-pass" className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                Password
              </label>
              <input
                id="admin-pass"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded px-3 py-2 text-sm focus:outline-none focus:border-[var(--accent)]"
                placeholder="Enter password"
              />
            </div>
            <button
              type="submit"
              disabled={authLoading}
              className="w-full bg-[var(--accent)] hover:bg-[var(--accent-dark)] disabled:opacity-60 text-white text-xs font-bold uppercase tracking-wider py-2.5 rounded transition-colors"
            >
              {authLoading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-newspaper mx-auto px-4 py-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-slate-900 dark:border-slate-700 pb-4 mb-5">
        <div>
          <h1 className="font-serif text-3xl font-extrabold text-slate-900 dark:text-white">
            Jahedul Islam Hridoy Admin
          </h1>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
            Manage articles, sections, theme appearance, and site settings.
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 border border-slate-300 dark:border-slate-700 hover:border-slate-900 dark:hover:border-white text-slate-800 dark:text-slate-200 text-xs font-semibold px-3.5 py-2 rounded transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>View Site</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 bg-slate-900 dark:bg-slate-800 hover:bg-[var(--accent)] text-white text-xs font-semibold px-3.5 py-2 rounded transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Log Out</span>
          </button>
        </div>
      </div>

      {demoMode && (
        <div className="mb-5 flex items-start gap-2.5 bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-200 text-xs sm:text-sm px-4 py-3 rounded">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-700 dark:text-amber-400" />
          <p>
            <strong>Demo mode active:</strong> <code>MONGODB_URI</code> is not set, so admin edits
            live in server memory only. Add <code>MONGODB_URI</code> in <code>.env.local</code> for
            permanent MongoDB storage.
          </p>
        </div>
      )}

      {statusMessage.text && (
        <div
          className={`mb-5 flex items-center gap-2 text-xs sm:text-sm px-4 py-3 rounded border ${
            statusMessage.type === 'error'
              ? 'bg-red-50 dark:bg-red-950/50 border-red-200 dark:border-red-800 text-red-800 dark:text-red-200'
              : 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
          }`}
        >
          {statusMessage.type === 'error' ? (
            <AlertCircle className="w-4 h-4 shrink-0" />
          ) : (
            <CheckCircle2 className="w-4 h-4 shrink-0" />
          )}
          <span>{statusMessage.text}</span>
        </div>
      )}

      {/* Live Overview Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
        <div className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] rounded-md p-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Total Articles
          </p>
          <p className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
            {articles.length}
          </p>
        </div>
        <div className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] rounded-md p-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Total Article Views
          </p>
          <p className="mt-1 text-2xl font-extrabold text-[#0055FF]">
            {articles.reduce((sum, a) => sum + Number(a.views || 0), 0).toLocaleString()}
          </p>
        </div>
        <div className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] rounded-md p-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Work Proof &amp; Tools
          </p>
          <p className="mt-1 text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">
            {portfolioProjects.length}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setTab('inbox')}
          className="text-left border border-slate-200 dark:border-slate-800 hover:border-[#0055FF] bg-white dark:bg-[#111827] rounded-md p-4 transition-colors"
        >
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Direct Inbox Messages
          </p>
          <div className="mt-1 flex items-center gap-2">
            <span className="text-2xl font-extrabold text-slate-900 dark:text-white">
              {messages.length}
            </span>
            {messages.filter((m) => m.status === 'new').length > 0 && (
              <span className="rounded-full bg-[var(--accent)] text-white text-[10px] font-bold px-2 py-0.5">
                {messages.filter((m) => m.status === 'new').length} New
              </span>
            )}
          </div>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 dark:border-slate-800 pb-3 mb-6">
        <button
          type="button"
          onClick={() => setTab('articles')}
          className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold uppercase tracking-wider rounded transition-colors ${
            tab === 'articles'
              ? 'bg-[var(--accent)] text-white'
              : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Articles ({articles.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setTab('inbox')}
          className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold uppercase tracking-wider rounded transition-colors ${
            tab === 'inbox'
              ? 'bg-[var(--accent)] text-white'
              : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
          }`}
        >
          <Inbox className="w-4 h-4" />
          <span>
            Inbox ({messages.length}
            {messages.filter((m) => m.status === 'new').length > 0
              ? ` · ${messages.filter((m) => m.status === 'new').length} new`
              : ''}
            )
          </span>
        </button>
        <button
          type="button"
          onClick={() => setTab('categories')}
          className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold uppercase tracking-wider rounded transition-colors ${
            tab === 'categories'
              ? 'bg-[var(--accent)] text-white'
              : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
          }`}
        >
          <FolderPlus className="w-4 h-4" />
          <span>Categories ({categories.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setTab('theme')}
          className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold uppercase tracking-wider rounded transition-colors ${
            tab === 'theme'
              ? 'bg-[var(--accent)] text-white'
              : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
          }`}
        >
          <Palette className="w-4 h-4" />
          <span>Theme &amp; Design</span>
        </button>
        <button
          type="button"
          onClick={() => setTab('settings')}
          className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold uppercase tracking-wider rounded transition-colors ${
            tab === 'settings'
              ? 'bg-[var(--accent)] text-white'
              : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
          }`}
        >
          <Settings className="w-4 h-4" />
          <span>Site Settings</span>
        </button>
        <button
          type="button"
          onClick={() => setTab('portfolio')}
          className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold uppercase tracking-wider rounded transition-colors ${
            tab === 'portfolio'
              ? 'bg-[var(--accent)] text-white'
              : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
          }`}
        >
          <FolderPlus className="w-4 h-4" />
          <span>Portfolio ({portfolioProjects.length})</span>
        </button>
      </div>

      {/* ARTICLES TAB */}
      {tab === 'articles' && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
              {showArticleForm ? (editingId ? 'Edit Article' : 'New Article') : 'All Articles'}
            </h2>
            {!showArticleForm ? (
              <button
                type="button"
                onClick={startCreateArticle}
                className="inline-flex items-center gap-1.5 bg-[var(--accent)] hover:bg-[var(--accent-dark)] text-white text-xs font-bold uppercase tracking-wider px-4 py-2 rounded"
              >
                <Plus className="w-4 h-4" />
                <span>New Article</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setShowArticleForm(false)}
                className="text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              >
                Cancel
              </button>
            )}
          </div>

          {showArticleForm ? (
            <form
              onSubmit={handleSaveArticle}
              className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] rounded-md p-5 space-y-4"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                    Headline *
                  </label>
                  <input
                    type="text"
                    required
                    value={articleForm.title}
                    onChange={(e) => setArticleForm({ ...articleForm, title: e.target.value })}
                    className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                    Slug (optional — auto-generated)
                  </label>
                  <input
                    type="text"
                    value={articleForm.slug}
                    onChange={(e) => setArticleForm({ ...articleForm, slug: e.target.value })}
                    placeholder="bay-terminal-dredging-update"
                    className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                    Category
                  </label>
                  <select
                    value={articleForm.category}
                    onChange={(e) => setArticleForm({ ...articleForm, category: e.target.value })}
                    className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded px-3 py-2 text-sm"
                  >
                    {categories.map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                    District
                  </label>
                  <select
                    value={articleForm.district}
                    onChange={(e) => setArticleForm({ ...articleForm, district: e.target.value })}
                    className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded px-3 py-2 text-sm"
                  >
                    {DISTRICTS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                    Author
                  </label>
                  <input
                    type="text"
                    value={articleForm.author}
                    onChange={(e) => setArticleForm({ ...articleForm, author: e.target.value })}
                    className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                    Status
                  </label>
                  <select
                    value={articleForm.status}
                    onChange={(e) => setArticleForm({ ...articleForm, status: e.target.value })}
                    className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded px-3 py-2 text-sm"
                  >
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                    Publish Date &amp; Time
                  </label>
                  <input
                    type="datetime-local"
                    value={articleForm.publishedAt}
                    onChange={(e) =>
                      setArticleForm({ ...articleForm, publishedAt: e.target.value })
                    }
                    className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                  Excerpt / Dek *
                </label>
                <textarea
                  rows={2}
                  required
                  value={articleForm.excerpt}
                  onChange={(e) => setArticleForm({ ...articleForm, excerpt: e.target.value })}
                  className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                  Full Body *
                </label>
                <textarea
                  rows={7}
                  required
                  value={articleForm.body}
                  onChange={(e) => setArticleForm({ ...articleForm, body: e.target.value })}
                  placeholder="Separate paragraphs with a blank line."
                  className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded px-3 py-2 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                    Featured Image URL
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={articleForm.featuredImage}
                      onChange={(e) =>
                        setArticleForm({ ...articleForm, featuredImage: e.target.value })
                      }
                      placeholder="https://... or upload below"
                      className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded px-3 py-2 text-sm"
                    />
                    <label className="inline-flex items-center gap-1.5 bg-slate-900 dark:bg-slate-800 hover:bg-[var(--accent)] text-white text-xs font-bold px-3.5 py-2 rounded cursor-pointer shrink-0 transition-colors">
                      <Upload className="w-3.5 h-3.5" />
                      <span>{uploading ? '...' : 'Upload'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                    </label>
                  </div>
                  {articleForm.featuredImage && (
                    <div className="mt-2 w-40 aspect-[16/10] overflow-hidden rounded border border-slate-200 dark:border-slate-700 bg-slate-100">
                      <NewsImage
                        src={articleForm.featuredImage}
                        alt="Article preview"
                        category={articleForm.category}
                        slug={articleForm.slug}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  {uploadNotice && (
                    <p className="mt-1.5 text-xs text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 rounded">
                      {uploadNotice}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                    Photo Caption
                  </label>
                  <input
                    type="text"
                    value={articleForm.imageCaption}
                    onChange={(e) =>
                      setArticleForm({ ...articleForm, imageCaption: e.target.value })
                    }
                    className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                  Video Upload / YouTube URL (Optional)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={articleForm.videoUrl}
                    onChange={(e) =>
                      setArticleForm({ ...articleForm, videoUrl: e.target.value })
                    }
                    placeholder="Upload MP4/WebM/MOV (max 12 MB) or paste YouTube / direct video link"
                    className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded px-3 py-2 text-sm"
                  />
                  <label className="inline-flex items-center gap-1.5 bg-[var(--accent)] hover:bg-[var(--accent-dark)] text-white text-xs font-bold px-3.5 py-2 rounded cursor-pointer shrink-0 transition-colors">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{videoUploading ? 'Uploading...' : 'Upload Video'}</span>
                    <input
                      type="file"
                      accept="video/mp4,video/webm,video/quicktime,video/ogg,.mp4,.webm,.mov"
                      onChange={handleVideoUpload}
                      className="hidden"
                    />
                  </label>
                </div>
                {articleForm.videoUrl && (
                  <div className="mt-2 flex flex-col sm:flex-row sm:items-center gap-3">
                    {!/youtube\.com|youtu\.be/i.test(articleForm.videoUrl) && (
                      <video
                        src={articleForm.videoUrl}
                        controls
                        className="w-56 aspect-video rounded border border-slate-200 dark:border-slate-700 bg-black"
                      />
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setArticleForm((prev) => ({ ...prev, videoUrl: '' }));
                        setVideoNotice('');
                      }}
                      className="self-start text-xs font-semibold text-red-600 hover:underline"
                    >
                      Remove Video
                    </button>
                  </div>
                )}
                {videoNotice && (
                  <p className="mt-1.5 text-xs text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 rounded">
                    {videoNotice}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-1">
                <label className="inline-flex items-center gap-2 text-sm font-medium text-slate-800 dark:text-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={articleForm.lead}
                    onChange={(e) => setArticleForm({ ...articleForm, lead: e.target.checked })}
                    className="accent-[var(--accent)] w-4 h-4"
                  />
                  <span>Main Homepage Lead</span>
                </label>
                <label className="inline-flex items-center gap-2 text-sm font-medium text-slate-800 dark:text-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={articleForm.featured}
                    onChange={(e) => setArticleForm({ ...articleForm, featured: e.target.checked })}
                    className="accent-[var(--accent)] w-4 h-4"
                  />
                  <span>Featured Story</span>
                </label>
              </div>

              <div className="pt-2 flex items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 bg-[var(--accent)] hover:bg-[var(--accent-dark)] text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded"
                >
                  <Save className="w-4 h-4" />
                  <span>{editingId ? 'Update Article' : 'Publish Article'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowArticleForm(false)}
                  className="border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-semibold px-4 py-2.5 rounded"
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-md">
              <table className="w-full text-left border-collapse text-sm">
                <thead className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 text-[11px] uppercase tracking-wider text-slate-600 dark:text-slate-400">
                  <tr>
                    <th className="py-3 px-4">Headline</th>
                    <th className="py-3 px-4">Section</th>
                    <th className="py-3 px-4">District</th>
                    <th className="py-3 px-4">Views</th>
                    <th className="py-3 px-4">Date</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-[#111827]">
                  {loadingData ? (
                    <tr>
                      <td colSpan={7} className="py-8 text-center text-slate-500">
                        Loading articles...
                      </td>
                    </tr>
                  ) : (
                    articles.map((art) => (
                      <tr key={art._id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                        <td className="py-3 px-4 max-w-md">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-9 shrink-0 rounded-sm overflow-hidden bg-slate-100 dark:bg-slate-800 hidden sm:block">
                              <NewsImage
                                src={art.featuredImage}
                                alt={art.title}
                                category={art.category}
                                slug={art.slug}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="min-w-0">
                              <Link
                                href={`/article/${art.slug}`}
                                className="font-serif font-bold text-slate-900 dark:text-white hover:text-[var(--accent)] line-clamp-1"
                              >
                                {art.title}
                              </Link>
                              <div className="flex gap-1.5 mt-1">
                                {art.lead && (
                                  <span className="text-[10px] font-bold uppercase bg-[var(--accent)] text-white px-1.5 py-0.5 rounded-sm">
                                    Lead
                                  </span>
                                )}
                                {art.featured && (
                                  <span className="text-[10px] font-bold uppercase bg-slate-800 dark:bg-slate-700 text-white px-1.5 py-0.5 rounded-sm">
                                    Featured
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-xs capitalize text-slate-700 dark:text-slate-300">
                          {art.category.replace(/-/g, ' ')}
                        </td>
                        <td className="py-3 px-4 text-xs text-slate-600 dark:text-slate-400">{art.district}</td>
                        <td className="py-3 px-4 text-xs font-bold text-slate-700 dark:text-slate-300 whitespace-nowrap">
                          <span className="inline-flex items-center gap-1">
                            <Eye className="w-3.5 h-3.5 text-[#0055FF]" />
                            {Number(art.views || 0).toLocaleString()}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-xs text-slate-600 dark:text-slate-400 whitespace-nowrap">
                          {formatAdminDate(art.publishedAt)}
                        </td>
                        <td className="py-3 px-4">
                          <span
                            className={`text-[11px] font-bold uppercase px-2 py-0.5 rounded ${
                              art.status === 'published'
                                ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                                : 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800'
                            }`}
                          >
                            {art.status}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => startEditArticle(art)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-[var(--accent)] mr-3"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteArticle(art._id)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 dark:text-red-400 hover:text-red-800"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Delete</span>
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* CATEGORIES TAB */}
      {tab === 'categories' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5">
            <form
              onSubmit={handleCreateCategory}
              className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] rounded-md p-5 space-y-4"
            >
              <h2 className="font-serif text-xl font-bold text-slate-900 dark:text-white">Add Category</h2>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                  Name *
                </label>
                <input
                  type="text"
                  required
                  value={catForm.name}
                  onChange={(e) => setCatForm({ ...catForm, name: e.target.value })}
                  placeholder="e.g. Tech & Startups"
                  className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                  Slug (optional)
                </label>
                <input
                  type="text"
                  value={catForm.slug}
                  onChange={(e) => setCatForm({ ...catForm, slug: e.target.value })}
                  placeholder="tech-and-startups"
                  className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={catForm.description}
                  onChange={(e) => setCatForm({ ...catForm, description: e.target.value })}
                  className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded px-3 py-2 text-sm"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 bg-[var(--accent)] hover:bg-[var(--accent-dark)] text-white text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded"
              >
                <Plus className="w-4 h-4" />
                <span>Add Category</span>
              </button>
            </form>
          </div>

          <div className="lg:col-span-7">
            <div className="border border-slate-200 dark:border-slate-800 divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-[#111827] rounded-md">
              {categories.map((cat) => (
                <div key={cat._id} className="p-4 flex items-center justify-between gap-4">
                  <div>
                    <Link
                      href={`/category/${cat.slug}`}
                      className="font-serif font-bold text-base text-slate-900 dark:text-white hover:text-[var(--accent)]"
                    >
                      {cat.name}
                    </Link>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      /category/{cat.slug} &middot; {cat.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteCategory(cat._id)}
                    className="text-xs font-semibold text-red-600 dark:text-red-400 hover:text-red-800 shrink-0"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* THEME & DESIGN TAB */}
      {tab === 'theme' && (
        <AdminThemePanel
          settings={settings}
          setSettings={setSettings}
          onSave={handleSaveSettings}
          saving={savingSettings}
        />
      )}

      {/* SETTINGS TAB */}
      {tab === 'settings' && (
        <form
          onSubmit={handleSaveSettings}
          className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] rounded-md p-6 space-y-4 max-w-3xl"
        >
          <h2 className="font-serif text-xl font-bold text-slate-900 dark:text-white">Site Settings</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                Site Name
              </label>
              <input
                type="text"
                value={settings.siteName || ''}
                onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
                placeholder="Jahedul Islam Hridoy"
                className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                Domain
              </label>
              <input
                type="text"
                value={settings.domain || ''}
                onChange={(e) => setSettings({ ...settings, domain: e.target.value })}
                placeholder="jahedulislamhridoy.com"
                className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                Tagline
              </label>
              <input
                type="text"
                value={settings.tagline || ''}
                onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
                className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                Editor / Publisher Credit
              </label>
              <input
                type="text"
                value={settings.editorName || ''}
                onChange={(e) => setSettings({ ...settings, editorName: e.target.value })}
                className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
              Newsroom Address
            </label>
            <input
              type="text"
              value={settings.address || ''}
              onChange={(e) => setSettings({ ...settings, address: e.target.value })}
              className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded px-3 py-2 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                Phone
              </label>
              <input
                type="text"
                value={settings.phone || ''}
                onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                Email
              </label>
              <input
                type="email"
                value={settings.email || ''}
                onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                Facebook URL
              </label>
              <input
                type="url"
                value={settings.facebookUrl || ''}
                onChange={(e) => setSettings({ ...settings, facebookUrl: e.target.value })}
                className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                WhatsApp Chat Link (Optional)
              </label>
              <input
                type="url"
                value={settings.whatsappUrl || ''}
                onChange={(e) => setSettings({ ...settings, whatsappUrl: e.target.value })}
                placeholder="https://wa.me/8801XXXXXXXXX"
                className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                Telegram Link (Optional)
              </label>
              <input
                type="url"
                value={settings.telegramUrl || ''}
                onChange={(e) => setSettings({ ...settings, telegramUrl: e.target.value })}
                placeholder="https://t.me/yourusername"
                className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                X (Twitter) URL
              </label>
              <input
                type="url"
                value={settings.twitterUrl || ''}
                onChange={(e) => setSettings({ ...settings, twitterUrl: e.target.value })}
                className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                YouTube URL
              </label>
              <input
                type="url"
                value={settings.youtubeUrl || ''}
                onChange={(e) => setSettings({ ...settings, youtubeUrl: e.target.value })}
                className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                Instagram URL
              </label>
              <input
                type="url"
                value={settings.instagramUrl || ''}
                onChange={(e) => setSettings({ ...settings, instagramUrl: e.target.value })}
                className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
              Footer About Text
            </label>
            <textarea
              rows={3}
              value={settings.footerText || ''}
              onChange={(e) => setSettings({ ...settings, footerText: e.target.value })}
              className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded px-3 py-2 text-sm"
            />
          </div>

          {/* About Me / Founder Profile */}
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-4">
            <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-white">
              About Me / Founder Profile
            </h3>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="w-20 h-20 rounded-full border-2 border-slate-300 dark:border-slate-700 bg-slate-900 overflow-hidden shrink-0 flex items-center justify-center text-white font-serif font-bold text-xl">
                {settings.founderAvatar ? (
                  <img
                    src={settings.founderAvatar}
                    alt="Profile preview"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  'JH'
                )}
              </div>
              <div className="flex-1 space-y-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  Profile Photo URL or Upload
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={settings.founderAvatar || ''}
                    onChange={(e) => setSettings({ ...settings, founderAvatar: e.target.value })}
                    placeholder="https://... or click Upload"
                    className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded px-3 py-2 text-sm"
                  />
                  <label className="inline-flex items-center gap-1.5 bg-slate-900 dark:bg-slate-800 hover:bg-[var(--accent)] text-white text-xs font-bold px-3.5 py-2 rounded cursor-pointer shrink-0 transition-colors">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{avatarUploading ? '...' : 'Upload'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleAvatarUpload}
                      className="hidden"
                    />
                  </label>
                </div>
                {avatarNotice && (
                  <p className="text-xs text-emerald-700 dark:text-emerald-300">{avatarNotice}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  value={settings.founderName || ''}
                  onChange={(e) => setSettings({ ...settings, founderName: e.target.value })}
                  placeholder="Jahedul Islam Hridoy"
                  className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                  Role / Title
                </label>
                <input
                  type="text"
                  value={settings.founderRole || ''}
                  onChange={(e) => setSettings({ ...settings, founderRole: e.target.value })}
                  placeholder="Founder & Chief Editor"
                  className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                  Location
                </label>
                <input
                  type="text"
                  value={settings.founderLocation || ''}
                  onChange={(e) => setSettings({ ...settings, founderLocation: e.target.value })}
                  placeholder="Chattogram, Bangladesh"
                  className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                About Me Bio
              </label>
              <textarea
                rows={4}
                value={settings.founderBio || ''}
                onChange={(e) => setSettings({ ...settings, founderBio: e.target.value })}
                placeholder="Write a short bio about yourself..."
                className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded px-3 py-2 text-sm"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={savingSettings}
            className="inline-flex items-center gap-1.5 bg-[var(--accent)] hover:bg-[var(--accent-dark)] disabled:opacity-60 text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded"
          >
            <Save className="w-4 h-4" />
            <span>{savingSettings ? 'Saving...' : 'Save Settings'}</span>
          </button>
        </form>
      )}

      {/* INBOX TAB */}
      {tab === 'inbox' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
              Direct Contact &amp; Case Inquiries ({messages.length})
            </h2>
            <button
              type="button"
              onClick={loadAll}
              className="text-xs font-bold uppercase tracking-wider text-[var(--accent)] hover:underline"
            >
              Refresh Inbox
            </button>
          </div>

          {messages.length === 0 ? (
            <div className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] rounded-md p-8 text-center text-sm text-slate-500 dark:text-slate-400">
              No inquiries received yet. Messages submitted at /contact will appear here.
            </div>
          ) : (
            <div className="space-y-3">
              {messages.map((msg) => (
                <div
                  key={msg._id}
                  className={`border rounded-md p-5 bg-white dark:bg-[#111827] ${
                    msg.status === 'new'
                      ? 'border-[#0055FF]/60 dark:border-blue-600/60'
                      : 'border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span
                          className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                            msg.status === 'new'
                              ? 'bg-[#0055FF] text-white'
                              : msg.status === 'resolved'
                                ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                          }`}
                        >
                          {msg.status}
                        </span>
                        <span className="text-[11px] font-bold text-[var(--accent)]">
                          {msg.serviceType}
                        </span>
                        <span className="text-[11px] text-slate-500 dark:text-slate-400">
                          {formatAdminDate(msg.createdAt)}
                        </span>
                      </div>
                      <h3 className="font-bold text-base text-slate-900 dark:text-white">
                        {msg.subject}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                        From <strong>{msg.name}</strong> &middot;{' '}
                        <a href={`mailto:${msg.email}`} className="underline hover:text-[#0055FF]">
                          {msg.email}
                        </a>
                        {msg.contactHandle ? <> &middot; Direct: {msg.contactHandle}</> : null}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={`mailto:${msg.email}?subject=${encodeURIComponent(`Re: ${msg.subject}`)}`}
                        className="inline-flex items-center gap-1 rounded bg-[#0055FF] hover:bg-[#0044CC] text-white text-xs font-bold px-3 py-1.5"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>Reply</span>
                      </a>
                      {msg.status !== 'resolved' && (
                        <button
                          type="button"
                          onClick={async () => {
                            const res = await fetch('/api/contact', {
                              method: 'PATCH',
                              headers: { 'Content-Type': 'application/json' },
                              body: JSON.stringify({ id: msg._id, status: 'resolved' }),
                            });
                            if (res.ok) {
                              notify('success', 'Inquiry marked as resolved.');
                              await loadAll();
                            }
                          }}
                          className="rounded border border-emerald-300 dark:border-emerald-700 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 text-xs font-bold px-3 py-1.5"
                        >
                          Mark Resolved
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={async () => {
                          if (!window.confirm('Delete this inquiry?')) return;
                          const res = await fetch(`/api/contact?id=${encodeURIComponent(msg._id)}`, {
                            method: 'DELETE',
                          });
                          if (res.ok) {
                            notify('success', 'Inquiry deleted.');
                            await loadAll();
                          }
                        }}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:underline px-2 py-1.5"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>

                  <p className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 text-sm text-slate-700 dark:text-slate-300 whitespace-pre-line leading-relaxed">
                    {msg.message}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* PORTFOLIO TAB */}
      {tab === 'portfolio' && (
        <div className="space-y-6">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const method = projForm._id ? 'PUT' : 'POST';
              const res = await fetch('/api/portfolio', {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(projForm),
              });
              const data = await res.json();
              if (!res.ok) {
                notify('error', data.error || 'Could not save project.');
                return;
              }
              notify('success', projForm._id ? 'Project updated.' : 'Project added to Portfolio.');
              setProjForm({
                _id: '',
                title: '',
                category: 'Web & Tools',
                description: '',
                screenshotUrl: '',
                liveUrl: '',
                githubUrl: '',
                techStack: '',
                order: 0,
              });
              await loadAll();
              router.refresh();
            }}
            className="jannah-card border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-white">
                {projForm._id ? 'Edit Portfolio Project' : 'Add Project / Tool to Portfolio'}
              </h3>
              <Link
                href="/portfolio"
                target="_blank"
                className="text-xs font-bold text-[var(--accent)] hover:underline"
              >
                View /portfolio &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                  Project / Tool Title *
                </label>
                <input
                  type="text"
                  required
                  value={projForm.title}
                  onChange={(e) => setProjForm({ ...projForm, title: e.target.value })}
                  placeholder="e.g. Auto State Maker"
                  className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                  Category
                </label>
                <input
                  type="text"
                  value={projForm.category}
                  onChange={(e) => setProjForm({ ...projForm, category: e.target.value })}
                  placeholder="Fake Page Removed, Harassment Issue Solved, My Tools & Projects"
                  className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded px-3 py-2 text-sm"
                />
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {[
                    'Fake Page Removed',
                    'Harassment Issue Solved',
                    'My Tools & Projects',
                    'Web Platform',
                  ].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setProjForm({ ...projForm, category: preset })}
                      className="text-[10px] font-bold rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-[#0055FF] hover:text-white text-slate-700 dark:text-slate-300 px-2.5 py-0.5 transition-colors"
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                Description *
              </label>
              <textarea
                rows={3}
                required
                value={projForm.description}
                onChange={(e) => setProjForm({ ...projForm, description: e.target.value })}
                placeholder="Describe what this tool or project does..."
                className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded px-3 py-2 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                  Screenshot Image
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={projForm.screenshotUrl}
                    onChange={(e) => setProjForm({ ...projForm, screenshotUrl: e.target.value })}
                    placeholder="Upload screenshot or paste URL"
                    className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded px-3 py-2 text-sm"
                  />
                  <label className="inline-flex items-center gap-1.5 bg-slate-900 dark:bg-slate-800 hover:bg-[var(--accent)] text-white text-xs font-bold px-3.5 py-2 rounded cursor-pointer shrink-0 transition-colors">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{projUploading ? '...' : 'Upload'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        setProjUploading(true);
                        try {
                          const fd = new FormData();
                          fd.append('file', file);
                          const res = await fetch('/api/upload', { method: 'POST', body: fd });
                          const data = await res.json();
                          if (res.ok && data.url) {
                            setProjForm((prev) => ({ ...prev, screenshotUrl: data.url }));
                            notify('success', 'Screenshot uploaded.');
                          } else {
                            notify('error', data.error || 'Screenshot upload failed.');
                          }
                        } finally {
                          setProjUploading(false);
                          e.target.value = '';
                        }
                      }}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                  Tech Stack (comma separated)
                </label>
                <input
                  type="text"
                  value={projForm.techStack}
                  onChange={(e) => setProjForm({ ...projForm, techStack: e.target.value })}
                  placeholder="Next.js, JavaScript, MongoDB"
                  className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                  Live URL (Optional)
                </label>
                <input
                  type="text"
                  value={projForm.liveUrl}
                  onChange={(e) => setProjForm({ ...projForm, liveUrl: e.target.value })}
                  placeholder="https://..."
                  className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                  GitHub / Source URL (Optional)
                </label>
                <input
                  type="text"
                  value={projForm.githubUrl}
                  onChange={(e) => setProjForm({ ...projForm, githubUrl: e.target.value })}
                  placeholder="https://github.com/..."
                  className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 bg-[var(--accent)] hover:bg-[var(--accent-dark)] text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded"
              >
                <Save className="w-4 h-4" />
                <span>{projForm._id ? 'Update Project' : 'Save Project'}</span>
              </button>
              {projForm._id && (
                <button
                  type="button"
                  onClick={() =>
                    setProjForm({
                      _id: '',
                      title: '',
                      category: 'Web & Tools',
                      description: '',
                      screenshotUrl: '',
                      liveUrl: '',
                      githubUrl: '',
                      techStack: '',
                      order: 0,
                    })
                  }
                  className="text-xs font-semibold text-slate-600 dark:text-slate-300 hover:underline"
                >
                  Cancel Edit
                </button>
              )}
            </div>
          </form>

          {portfolioProjects.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {portfolioProjects.map((p) => (
                <div
                  key={p._id}
                  className="jannah-card border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-4 flex gap-4 items-start"
                >
                  {p.screenshotUrl && (
                    <img
                      src={p.screenshotUrl}
                      alt={p.title}
                      className="w-24 h-16 object-cover rounded border border-slate-200 dark:border-slate-700 shrink-0"
                    />
                  )}
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--accent)]">
                      {p.category}
                    </span>
                    <h4 className="font-serif font-bold text-slate-900 dark:text-white truncate">
                      {p.title}
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 mt-0.5">
                      {p.description}
                    </p>
                    <div className="mt-2 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setProjForm({ ...p })}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-[var(--accent)]"
                      >
                        <Pencil className="w-3 h-3" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          if (!window.confirm('Delete this project?')) return;
                          const res = await fetch(
                            `/api/portfolio?id=${encodeURIComponent(p._id)}`,
                            { method: 'DELETE' }
                          );
                          if (res.ok) {
                            notify('success', 'Project deleted.');
                            await loadAll();
                            router.refresh();
                          }
                        }}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:underline"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
