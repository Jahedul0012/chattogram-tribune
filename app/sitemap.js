import { getArticles, getCategories } from '@/lib/data';

export const dynamic = 'force-dynamic';

export default async function sitemap() {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://jahedulislamhridoy.com').replace(/\/+$/, '');
  const [articles, categories] = await Promise.all([
    getArticles({ sort: 'latest', limit: 200 }),
    getCategories(),
  ]);

  const staticRoutes = ['', '/about', '/contact', '/epaper', '/dmca', '/search'].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'hourly' : 'weekly',
    priority: route === '' ? 1.0 : 0.7,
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
