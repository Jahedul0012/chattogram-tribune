import { getArticles, getCategories } from '@/lib/data';

export const dynamic = 'force-dynamic';

export default async function sitemap() {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://jahedulislamhridoy.com').replace(/\/+$/, '');
  const [articles, categories] = await Promise.all([
    getArticles({ sort: 'latest', limit: 200, summaryOnly: true }),
    getCategories(),
  ]);

  const staticRoutes = [
    { path: '', freq: 'hourly', priority: 1.0 },
    { path: '/portfolio', freq: 'daily', priority: 0.9 },
    { path: '/news', freq: 'hourly', priority: 0.9 },
    { path: '/about', freq: 'weekly', priority: 0.85 },
    { path: '/contact', freq: 'monthly', priority: 0.75 },
    { path: '/dmca', freq: 'monthly', priority: 0.7 },
    { path: '/epaper', freq: 'daily', priority: 0.7 },
    { path: '/search', freq: 'weekly', priority: 0.6 },
  ].map((item) => ({
    url: `${baseUrl}${item.path}`,
    lastModified: new Date(),
    changeFrequency: item.freq,
    priority: item.priority,
  }));

  const categoryRoutes = categories.map((cat) => ({
    url: `${baseUrl}/category/${cat.slug}`,
    lastModified: new Date(),
    changeFrequency: 'daily',
    priority: 0.8,
  }));

  const articleRoutes = articles.map((art) => ({
    url: `${baseUrl}/article/${art.slug}`,
    lastModified: new Date(art.publishedAt),
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  return [...staticRoutes, ...categoryRoutes, ...articleRoutes];
}
