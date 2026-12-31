import { cache } from 'react';
import { revalidatePath, revalidateTag, unstable_cache } from 'next/cache';
import { connectDB, hasDatabase } from './db';
import { Article, Category, ContactMessage, PortfolioProject, Setting } from './models';
import { DEMO_ARTICLES, DEMO_CATEGORIES, DEMO_SETTINGS, getFallbackImage } from './demo';
import { estimateReadTime } from './format';

function invalidateCache(tags = [], paths = []) {
  for (const tag of tags) {
    try {
      revalidateTag(tag);
    } catch {
      // Safe outside Next.js request context
    }
  }
  for (const p of paths) {
    try {
      revalidatePath(p);
    } catch {
      // Safe outside Next.js request context
    }
  }
}

const globalStore = globalThis;

function getMemoryStore() {
  if (!globalStore._ctDemoStore) {
    globalStore._ctDemoStore = {
      articles: DEMO_ARTICLES.map((a) => ({ ...a })),
      categories: DEMO_CATEGORIES.map((c) => ({ ...c })),
      settings: { ...DEMO_SETTINGS },
    };
  }
  return globalStore._ctDemoStore;
}

export function safeUrl(raw = '') {
  const s = String(raw || '').trim();
  if (!s) return '';
  if (s.startsWith('/') && !s.startsWith('//')) return s;
  try {
    const u = new URL(s);
    if (u.protocol === 'https:' || u.protocol === 'http:') return s;
  } catch {
    return '';
  }
  return '';
}

export function slugify(text = '') {
  return String(text)
    .toLowerCase()
    .trim()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function serializeArticle(doc, { omitBody = false } = {}) {
  if (!doc) return null;
  const obj = typeof doc.toObject === 'function' ? doc.toObject() : { ...doc };
  const category = obj.category || 'chattogram';
  const slug = obj.slug || '';
  const rawBody = obj.body || '';
  return {
    _id: String(obj._id || obj.id || slug),
    title: obj.title || '',
    slug,
    category,
    excerpt: obj.excerpt || '',
    body: omitBody ? '' : rawBody,
    readTime: obj.readTime || estimateReadTime(rawBody || obj.excerpt || ''),
    featuredImage: safeUrl(obj.featuredImage) || getFallbackImage(category, slug),
    videoUrl: safeUrl(obj.videoUrl),
    imageCaption: obj.imageCaption || '',
    author: obj.author || 'Tribune Desk',
    district: obj.district || 'Chattogram',
    featured: Boolean(obj.featured),
    lead: Boolean(obj.lead),
    status: obj.status || 'published',
    views: Number(obj.views || 0),
    isSample: Boolean(obj.isSample),
    publishedAt: obj.publishedAt ? new Date(obj.publishedAt).toISOString() : new Date().toISOString(),
  };
}

function serializeCategory(doc) {
  if (!doc) return null;
  const obj = typeof doc.toObject === 'function' ? doc.toObject() : { ...doc };
  return {
    _id: String(obj._id || obj.slug),
    name: obj.name || '',
    slug: obj.slug || '',
    description: obj.description || '',
    showInNav: obj.showInNav !== false,
    order: Number(obj.order || 0),
  };
}

function serializeSettings(doc) {
  if (!doc) return { ...DEMO_SETTINGS };
  const obj = typeof doc.toObject === 'function' ? doc.toObject() : { ...doc };
  return {
    ...DEMO_SETTINGS,
    ...obj,
    _id: obj._id ? String(obj._id) : 'site',
  };
}

export function isDemoMode() {
  return !hasDatabase();
}

async function fetchArticlesRaw(options = {}) {
  const {
    category,
    district,
    search,
    includeDrafts = false,
    limit,
    sort = 'latest',
    summaryOnly = false,
  } = options;

  if (hasDatabase()) {
    try {
      await connectDB();
      const query = {};
      if (!includeDrafts) query.status = 'published';
      if (category) query.category = category.toLowerCase();
      if (district) query.district = new RegExp(`^${district.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'i');
      if (search) {
        const rx = new RegExp(search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
        query.$or = [{ title: rx }, { excerpt: rx }, { body: rx }, { district: rx }, { category: rx }];
      }
      const sortObj = sort === 'popular' ? { views: -1, publishedAt: -1 } : { publishedAt: -1 };
      let q = Article.find(query).sort(sortObj);
      if (limit) q = q.limit(limit);
      const docs = await q.lean();
      if (docs.length > 0 || includeDrafts || search || district) {
        return docs.map((d) => serializeArticle(d, { omitBody: summaryOnly }));
      }
    } catch (err) {
      console.error('[data] MongoDB getArticles fallback to demo:', err.message);
    }
  }

  const store = getMemoryStore();
  let items = store.articles.map((a) => serializeArticle(a, { omitBody: summaryOnly }));

  if (!includeDrafts) {
    items = items.filter((a) => a.status === 'published');
  }
  if (category) {
    const cat = category.toLowerCase();
    items = items.filter((a) => a.category === cat);
  }
  if (district) {
    const dist = district.toLowerCase();
    items = items.filter((a) => a.district.toLowerCase() === dist);
  }
  if (search) {
    const term = search.toLowerCase().trim();
    items = items.filter(
      (a) =>
        a.title.toLowerCase().includes(term) ||
        a.excerpt.toLowerCase().includes(term) ||
        a.body.toLowerCase().includes(term) ||
        a.district.toLowerCase().includes(term) ||
        a.category.toLowerCase().includes(term)
    );
  }

  if (sort === 'popular') {
    items.sort((a, b) => b.views - a.views || new Date(b.publishedAt) - new Date(a.publishedAt));
  } else {
    items.sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
  }

  if (limit) {
    items = items.slice(0, limit);
  }
  return items;
}

const getCachedPublicArticles = unstable_cache(
  async (categoryKey, sortKey, limitKey, summaryKey) =>
    fetchArticlesRaw({
      category: categoryKey === 'all' ? undefined : categoryKey,
      sort: sortKey,
      limit: limitKey === 'all' ? undefined : Number(limitKey),
      summaryOnly: summaryKey === 'sum',
    }),
  ['public-articles-v1'],
  { revalidate: 60, tags: ['articles'] }
);

const getArticlesDeduped = cache(async (categoryKey, sortKey, limitKey, summaryKey) =>
  getCachedPublicArticles(categoryKey, sortKey, limitKey, summaryKey)
);

export async function getArticles(options = {}) {
  const { category, district, search, includeDrafts = false, limit, sort = 'latest', summaryOnly = false } = options;
  if (includeDrafts || search || district || !hasDatabase()) {
    return fetchArticlesRaw(options);
  }
  return getArticlesDeduped(
    category ? String(category).toLowerCase() : 'all',
    sort || 'latest',
    limit ? String(limit) : 'all',
    summaryOnly ? 'sum' : 'full'
  );
}

const getCachedArticleBySlug = unstable_cache(
  async (cleanSlug) => {
    if (hasDatabase()) {
      try {
        await connectDB();
        const doc = await Article.findOne({ slug: cleanSlug }).lean();
        if (doc) return serializeArticle(doc);
      } catch (err) {
        console.error('[data] MongoDB getArticleBySlug error:', err.message);
      }
    }
    const store = getMemoryStore();
    const found = store.articles.find((a) => a.slug.toLowerCase() === cleanSlug);
    return found ? serializeArticle(found) : null;
  },
  ['article-by-slug-v1'],
  { revalidate: 60, tags: ['articles'] }
);

export const getArticleBySlug = cache(async (slug) => {
  if (!slug) return null;
  const cleanSlug = decodeURIComponent(slug).toLowerCase();
  if (!hasDatabase()) {
    const store = getMemoryStore();
    const found = store.articles.find((a) => a.slug.toLowerCase() === cleanSlug);
    return found ? serializeArticle(found) : null;
  }
  return getCachedArticleBySlug(cleanSlug);
});

export async function getArticleById(id) {
  if (!id) return null;

  if (hasDatabase()) {
    try {
      await connectDB();
      const doc = await Article.findById(id).lean();
      if (doc) return serializeArticle(doc);
    } catch (err) {
      console.error('[data] MongoDB getArticleById error:', err.message);
    }
  }

  const store = getMemoryStore();
  const found = store.articles.find((a) => String(a._id) === String(id));
  return found ? serializeArticle(found) : null;
}

export async function createArticle(data) {
  const title = (data.title || '').trim();
  const slug = slugify(data.slug || title) || `article-${Date.now()}`;
  const category = slugify(data.category || 'chattogram') || 'chattogram';
  const payload = {
    title,
    slug,
    category,
    excerpt: (data.excerpt || '').trim() || title,
    body: (data.body || '').trim() || (data.excerpt || title),
    featuredImage: safeUrl(data.featuredImage),
    videoUrl: safeUrl(data.videoUrl),
    imageCaption: (data.imageCaption || '').trim(),
    author: (data.author || 'Tribune Desk').trim(),
    district: (data.district || 'Chattogram').trim(),
    featured: Boolean(data.featured),
    lead: Boolean(data.lead),
    status: data.status === 'draft' ? 'draft' : 'published',
    views: Number(data.views || 0),
    isSample: Boolean(data.isSample),
    publishedAt: data.publishedAt ? new Date(data.publishedAt) : new Date(),
  };

  if (hasDatabase()) {
    await connectDB();
    if (payload.lead) {
      await Article.updateMany({ lead: true }, { $set: { lead: false } });
    }
    const created = await Article.create(payload);
    invalidateCache(['articles'], ['/', '/news', '/epaper', `/category/${payload.category}`, `/article/${created.slug}`]);
    return serializeArticle(created);
  }

  const store = getMemoryStore();
  if (payload.lead) {
    store.articles.forEach((a) => {
      a.lead = false;
    });
  }
  const uniqueSlug = store.articles.some((a) => a.slug === payload.slug)
    ? `${payload.slug}-${Date.now().toString().slice(-4)}`
    : payload.slug;

  const newArticle = {
    ...payload,
    _id: `art-${Date.now()}`,
    slug: uniqueSlug,
    publishedAt: payload.publishedAt.toISOString(),
  };
  store.articles.unshift(newArticle);
  return serializeArticle(newArticle);
}

export async function updateArticle(id, data) {
  const updates = {};
  if (data.title !== undefined) updates.title = String(data.title).trim();
  if (data.slug !== undefined && String(data.slug).trim()) updates.slug = slugify(data.slug);
  if (data.category !== undefined) updates.category = slugify(data.category);
  if (data.excerpt !== undefined) updates.excerpt = String(data.excerpt).trim();
  if (data.body !== undefined) updates.body = String(data.body);
  if (data.featuredImage !== undefined) updates.featuredImage = safeUrl(data.featuredImage);
  if (data.videoUrl !== undefined) updates.videoUrl = safeUrl(data.videoUrl);
  if (data.imageCaption !== undefined) updates.imageCaption = String(data.imageCaption).trim();
  if (data.author !== undefined) updates.author = String(data.author).trim();
  if (data.district !== undefined) updates.district = String(data.district).trim();
  if (data.featured !== undefined) updates.featured = Boolean(data.featured);
  if (data.lead !== undefined) updates.lead = Boolean(data.lead);
  if (data.status !== undefined) updates.status = data.status === 'draft' ? 'draft' : 'published';
  if (data.publishedAt !== undefined && String(data.publishedAt).trim()) {
    const parsed = new Date(data.publishedAt);
    if (!Number.isNaN(parsed.getTime())) {
      updates.publishedAt = hasDatabase() ? parsed : parsed.toISOString();
    }
  }

  if (hasDatabase()) {
    await connectDB();
    if (updates.lead) {
      await Article.updateMany({ _id: { $ne: id }, lead: true }, { $set: { lead: false } });
    }
    const updated = await Article.findByIdAndUpdate(id, updates, { new: true }).lean();
    if (updated) {
      invalidateCache(['articles'], ['/', '/news', '/epaper', `/category/${updated.category}`, `/article/${updated.slug}`]);
    }
    return updated ? serializeArticle(updated) : null;
  }

  const store = getMemoryStore();
  const idx = store.articles.findIndex((a) => String(a._id) === String(id));
  if (idx === -1) return null;
  if (updates.lead) {
    store.articles.forEach((a) => {
      a.lead = false;
    });
  }
  store.articles[idx] = { ...store.articles[idx], ...updates };
  return serializeArticle(store.articles[idx]);
}

export async function deleteArticle(id) {
  if (hasDatabase()) {
    await connectDB();
    const deleted = await Article.findByIdAndDelete(id).lean();
    if (deleted) {
      invalidateCache(['articles'], ['/', '/news', '/epaper', `/category/${deleted.category}`, `/article/${deleted.slug}`]);
    }
    return Boolean(deleted);
  }

  const store = getMemoryStore();
  const before = store.articles.length;
  store.articles = store.articles.filter((a) => String(a._id) !== String(id));
  return store.articles.length < before;
}

const getCachedCategories = unstable_cache(
  async () => {
    if (hasDatabase()) {
      try {
        await connectDB();
        const docs = await Category.find({}).sort({ order: 1, name: 1 }).lean();
        if (docs.length > 0) return docs.map(serializeCategory);
      } catch (err) {
        console.error('[data] MongoDB getCategories fallback to demo:', err.message);
      }
    }
    const store = getMemoryStore();
    return [...store.categories]
      .sort((a, b) => (a.order || 0) - (b.order || 0))
      .map(serializeCategory);
  },
  ['site-categories-v1'],
  { revalidate: 60, tags: ['categories'] }
);

export const getCategories = cache(async () => {
  if (!hasDatabase()) {
    const store = getMemoryStore();
    return [...store.categories]
      .sort((a, b) => (a.order || 0) - (b.order || 0))
      .map(serializeCategory);
  }
  return getCachedCategories();
});

export async function getCategoryBySlug(slug) {
  const categories = await getCategories();
  return categories.find((c) => c.slug === String(slug).toLowerCase()) || null;
}

export async function createCategory(data) {
  const name = (data.name || '').trim();
  const slug = slugify(data.slug || name);
  const payload = {
    name,
    slug,
    description: (data.description || '').trim(),
    showInNav: data.showInNav !== false,
    order: Number(data.order || 99),
  };

  if (hasDatabase()) {
    await connectDB();
    const created = await Category.create(payload);
    invalidateCache(['categories'], ['/', '/news']);
    return serializeCategory(created);
  }

  const store = getMemoryStore();
  const newCat = { ...payload, _id: `cat-${Date.now()}` };
  store.categories.push(newCat);
  return serializeCategory(newCat);
}

export async function deleteCategory(idOrSlug) {
  if (hasDatabase()) {
    await connectDB();
    const res = await Category.findOneAndDelete({
      $or: [{ _id: idOrSlug }, { slug: idOrSlug }],
    });
    if (res) invalidateCache(['categories'], ['/', '/news']);
    return Boolean(res);
  }

  const store = getMemoryStore();
  const before = store.categories.length;
  store.categories = store.categories.filter(
    (c) => String(c._id) !== String(idOrSlug) && c.slug !== String(idOrSlug)
  );
  return store.categories.length < before;
}

const getCachedSettings = unstable_cache(
  async () => {
    if (hasDatabase()) {
      try {
        await connectDB();
        const doc = await Setting.findOne({ key: 'site' }).lean();
        if (doc) return serializeSettings(doc);
      } catch (err) {
        console.error('[data] MongoDB getSettings fallback to demo:', err.message);
      }
    }
    const store = getMemoryStore();
    return serializeSettings(store.settings);
  },
  ['site-settings-v1'],
  { revalidate: 60, tags: ['settings'] }
);

export const getSettings = cache(async () => {
  if (!hasDatabase()) {
    const store = getMemoryStore();
    return serializeSettings(store.settings);
  }
  return getCachedSettings();
});

export async function updateSettings(data) {
  const stringAllowed = [
    'siteName',
    'tagline',
    'domain',
    'address',
    'phone',
    'email',
    'editorName',
    'facebookUrl',
    'whatsappUrl',
    'telegramUrl',
    'twitterUrl',
    'youtubeUrl',
    'instagramUrl',
    'footerText',
    'themePreset',
    'accentColor',
    'darkModeDefault',
    'heroStyle',
    'cardStyle',
    'watermarkUrl',
    'watermarkMode',
    'founderName',
    'founderRole',
    'founderLocation',
    'founderAvatar',
    'founderBio',
  ];
  const booleanAllowed = ['showTicker', 'showPortWidget', 'showSampleBadge'];
  const updates = {};
  const urlKeys = new Set([
    'facebookUrl',
    'whatsappUrl',
    'telegramUrl',
    'twitterUrl',
    'youtubeUrl',
    'instagramUrl',
    'founderAvatar',
    'watermarkUrl',
  ]);
  for (const key of stringAllowed) {
    if (data[key] !== undefined) {
      updates[key] = urlKeys.has(key) ? safeUrl(data[key]) : String(data[key]).trim();
    }
  }
  for (const key of booleanAllowed) {
    if (data[key] !== undefined) {
      updates[key] = Boolean(data[key]);
    }
  }
  if (data.watermarkOpacity !== undefined) {
    const num = Number(data.watermarkOpacity);
    if (!Number.isNaN(num)) {
      updates.watermarkOpacity = Math.min(0.4, Math.max(0.02, num));
    }
  }

  if (hasDatabase()) {
    await connectDB();
    const updated = await Setting.findOneAndUpdate(
      { key: 'site' },
      { $set: { ...updates, key: 'site' } },
      { upsert: true, new: true }
    ).lean();
    invalidateCache(['settings'], ['/', '/about', '/portfolio', '/news', '/contact', '/dmca']);
    return serializeSettings(updated);
  }

  const store = getMemoryStore();
  store.settings = { ...store.settings, ...updates };
  return serializeSettings(store.settings);
}

export function getCategoryName(slug, categories = DEMO_CATEGORIES) {
  const found = categories.find((c) => c.slug === slug);
  if (found) return found.name;
  return String(slug || 'News')
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

function serializePortfolioProject(doc) {
  if (!doc) return null;
  const obj = typeof doc.toObject === 'function' ? doc.toObject() : { ...doc };
  return {
    _id: String(obj._id || obj.id || ''),
    title: obj.title || '',
    category: obj.category || 'Web & Tools',
    description: obj.description || '',
    screenshotUrl: safeUrl(obj.screenshotUrl),
    liveUrl: safeUrl(obj.liveUrl),
    githubUrl: safeUrl(obj.githubUrl),
    techStack: obj.techStack || '',
    featured: Boolean(obj.featured),
    order: Number(obj.order || 0),
    createdAt: obj.createdAt ? new Date(obj.createdAt).toISOString() : new Date().toISOString(),
  };
}

const getCachedPortfolioProjects = unstable_cache(
  async () => {
    if (hasDatabase()) {
      try {
        await connectDB();
        const docs = await PortfolioProject.find({}).sort({ order: 1, createdAt: -1 }).lean();
        return docs.map(serializePortfolioProject);
      } catch (err) {
        console.error('[data] MongoDB getPortfolioProjects error:', err.message);
      }
    }
    const store = getMemoryStore();
    return (store.portfolio || []).map(serializePortfolioProject);
  },
  ['portfolio-projects-v1'],
  { revalidate: 60, tags: ['portfolio'] }
);

export const getPortfolioProjects = cache(async () => {
  if (!hasDatabase()) {
    const store = getMemoryStore();
    return (store.portfolio || []).map(serializePortfolioProject);
  }
  return getCachedPortfolioProjects();
});

export async function createPortfolioProject(data) {
  const payload = {
    title: String(data.title || '').trim(),
    category: String(data.category || 'Web & Tools').trim(),
    description: String(data.description || '').trim(),
    screenshotUrl: safeUrl(data.screenshotUrl),
    liveUrl: safeUrl(data.liveUrl),
    githubUrl: safeUrl(data.githubUrl),
    techStack: String(data.techStack || '').trim(),
    featured: Boolean(data.featured),
    order: Number(data.order || 0),
  };

  if (hasDatabase()) {
    await connectDB();
    const created = await PortfolioProject.create(payload);
    invalidateCache(['portfolio'], ['/', '/portfolio']);
    return serializePortfolioProject(created);
  }

  const store = getMemoryStore();
  if (!store.portfolio) store.portfolio = [];
  const item = { ...payload, _id: `proj-${Date.now()}`, createdAt: new Date().toISOString() };
  store.portfolio.unshift(item);
  return serializePortfolioProject(item);
}

export async function updatePortfolioProject(id, data) {
  const updates = {};
  if (data.title !== undefined) updates.title = String(data.title).trim();
  if (data.category !== undefined) updates.category = String(data.category).trim();
  if (data.description !== undefined) updates.description = String(data.description).trim();
  if (data.screenshotUrl !== undefined) updates.screenshotUrl = safeUrl(data.screenshotUrl);
  if (data.liveUrl !== undefined) updates.liveUrl = safeUrl(data.liveUrl);
  if (data.githubUrl !== undefined) updates.githubUrl = safeUrl(data.githubUrl);
  if (data.techStack !== undefined) updates.techStack = String(data.techStack).trim();
  if (data.featured !== undefined) updates.featured = Boolean(data.featured);
  if (data.order !== undefined) updates.order = Number(data.order || 0);

  if (hasDatabase()) {
    await connectDB();
    const updated = await PortfolioProject.findByIdAndUpdate(id, updates, { new: true }).lean();
    if (updated) invalidateCache(['portfolio'], ['/', '/portfolio']);
    return updated ? serializePortfolioProject(updated) : null;
  }

  const store = getMemoryStore();
  const idx = (store.portfolio || []).findIndex((p) => String(p._id) === String(id));
  if (idx === -1) return null;
  store.portfolio[idx] = { ...store.portfolio[idx], ...updates };
  return serializePortfolioProject(store.portfolio[idx]);
}

export async function deletePortfolioProject(id) {
  if (hasDatabase()) {
    await connectDB();
    const deleted = await PortfolioProject.findByIdAndDelete(id).lean();
    if (deleted) invalidateCache(['portfolio'], ['/', '/portfolio']);
    return Boolean(deleted);
  }
  const store = getMemoryStore();
  const before = (store.portfolio || []).length;
  store.portfolio = (store.portfolio || []).filter((p) => String(p._id) !== String(id));
  return store.portfolio.length < before;
}

export async function incrementArticleViews(slug) {
  if (!slug) return;
  const cleanSlug = decodeURIComponent(slug).toLowerCase();
  if (hasDatabase()) {
    try {
      await connectDB();
      await Article.updateOne({ slug: cleanSlug, status: 'published' }, { $inc: { views: 1 } });
    } catch (err) {
      console.error('[data] incrementArticleViews error:', err.message);
    }
    return;
  }
  const store = getMemoryStore();
  const found = store.articles.find((a) => a.slug.toLowerCase() === cleanSlug);
  if (found) found.views = Number(found.views || 0) + 1;
}

function serializeContactMessage(doc) {
  if (!doc) return null;
  const obj = typeof doc.toObject === 'function' ? doc.toObject() : { ...doc };
  return {
    _id: String(obj._id || obj.id || ''),
    name: obj.name || '',
    email: obj.email || '',
    contactHandle: obj.contactHandle || '',
    serviceType: obj.serviceType || 'General Inquiry',
    subject: obj.subject || '',
    message: obj.message || '',
    status: obj.status || 'new',
    createdAt: obj.createdAt ? new Date(obj.createdAt).toISOString() : new Date().toISOString(),
  };
}

export async function getContactMessages() {
  if (hasDatabase()) {
    try {
      await connectDB();
      const docs = await ContactMessage.find({}).sort({ createdAt: -1 }).limit(100).lean();
      return docs.map(serializeContactMessage);
    } catch (err) {
      console.error('[data] getContactMessages error:', err.message);
    }
  }
  const store = getMemoryStore();
  return (store.messages || []).map(serializeContactMessage);
}

export async function createContactMessage(data) {
  const payload = {
    name: String(data.name || '').trim().slice(0, 120),
    email: String(data.email || '').trim().slice(0, 160),
    contactHandle: String(data.contactHandle || '').trim().slice(0, 160),
    serviceType: String(data.serviceType || 'General Inquiry').trim().slice(0, 80),
    subject: String(data.subject || '').trim().slice(0, 200),
    message: String(data.message || '').trim().slice(0, 4000),
    status: 'new',
  };

  if (hasDatabase()) {
    await connectDB();
    const created = await ContactMessage.create(payload);
    return serializeContactMessage(created);
  }
  const store = getMemoryStore();
  if (!store.messages) store.messages = [];
  const item = { ...payload, _id: `msg-${Date.now()}`, createdAt: new Date().toISOString() };
  store.messages.unshift(item);
  return serializeContactMessage(item);
}

export async function updateContactMessageStatus(id, status) {
  const allowed = ['new', 'read', 'resolved'];
  const nextStatus = allowed.includes(status) ? status : 'read';
  if (hasDatabase()) {
    await connectDB();
    const updated = await ContactMessage.findByIdAndUpdate(
      id,
      { $set: { status: nextStatus } },
      { new: true }
    ).lean();
    return updated ? serializeContactMessage(updated) : null;
  }
  const store = getMemoryStore();
  const idx = (store.messages || []).findIndex((m) => String(m._id) === String(id));
  if (idx === -1) return null;
  store.messages[idx].status = nextStatus;
  return serializeContactMessage(store.messages[idx]);
}

export async function deleteContactMessage(id) {
  if (hasDatabase()) {
    await connectDB();
    const deleted = await ContactMessage.findByIdAndDelete(id).lean();
    return Boolean(deleted);
  }
  const store = getMemoryStore();
  const before = (store.messages || []).length;
  store.messages = (store.messages || []).filter((m) => String(m._id) !== String(id));
  return store.messages.length < before;
}
