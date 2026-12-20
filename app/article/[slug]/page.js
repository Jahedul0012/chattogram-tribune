import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, BookOpen, ChevronRight, Clock, Eye, MapPin, ShieldCheck, User } from 'lucide-react';
import {
  getArticleBySlug,
  getArticles,
  getCategories,
  getCategoryName,
  getSettings,
  incrementArticleViews,
} from '@/lib/data';
import { isAdminAuthenticated } from '@/lib/auth';
import { estimateReadTime, formatDateTime, formatRelativeTime } from '@/lib/format';
import NewsImage from '@/components/NewsImage';
import ReadingProgress from '@/components/ReadingProgress';
import ArticleBodyReader from '@/components/ArticleBodyReader';
import ContentProtection from '@/components/ContentProtection';

export const dynamic = 'force-dynamic';

function getBaseUrl(settings) {
  const domain = settings?.domain?.trim();
  if (domain) return `https://${domain.replace(/^https?:\/\//, '').replace(/\/+$/, '')}`;
  return (process.env.NEXT_PUBLIC_SITE_URL || 'https://jahedulislamhridoy.com').replace(/\/+$/, '');
}

export async function generateMetadata({ params }) {
  const [article, settings] = await Promise.all([getArticleBySlug(params.slug), getSettings()]);
  if (!article) {
    return { title: 'Story Not Found' };
  }
  const baseUrl = getBaseUrl(settings);
  const canonicalUrl = `${baseUrl}/article/${article.slug}`;
  const siteName = settings?.siteName || 'Jahedul Islam Hridoy Tribune';

  return {
    title: article.title,
    description: article.excerpt,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: 'article',
      url: canonicalUrl,
      title: article.title,
      description: article.excerpt,
      siteName,
      publishedTime: article.publishedAt,
      authors: [article.author],
      images: article.featuredImage ? [{ url: article.featuredImage, alt: article.title }] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.excerpt,
      images: article.featuredImage ? [article.featuredImage] : [],
    },
  };
}

function getYouTubeEmbedUrl(rawUrl = '') {
  const url = String(rawUrl || '').trim();
  if (!url) return null;
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
  );
  return match ? `https://www.youtube-nocookie.com/embed/${match[1]}` : null;
}

export default async function ArticlePage({ params }) {
  const [article, categories, settings] = await Promise.all([
    getArticleBySlug(params.slug),
    getCategories(),
    getSettings(),
  ]);

  if (!article || (article.status === 'draft' && !isAdminAuthenticated())) {
    notFound();
  }

  if (article.status === 'published') {
    incrementArticleViews(article.slug).catch(() => {});
  }

  const categoryName = getCategoryName(article.category, categories);
  const baseUrl = getBaseUrl(settings);
  const canonicalUrl = `${baseUrl}/article/${article.slug}`;
  const siteName = settings?.siteName || 'Jahedul Islam Hridoy Tribune';
  const pubYear = new Date(article.publishedAt).getFullYear();

  const [sameCategory, popular] = await Promise.all([
    getArticles({ category: article.category, sort: 'latest', limit: 6 }),
    getArticles({ sort: 'popular', limit: 5 }),
  ]);

  const related = sameCategory.filter((a) => a.slug !== article.slug).slice(0, 4);
  const paragraphs = article.body
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: article.title,
    description: article.excerpt,
    image: article.featuredImage ? [article.featuredImage] : [],
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    author: {
      '@type': 'Person',
      name: article.author,
    },
    publisher: {
      '@type': 'NewsMediaOrganization',
      name: siteName,
      url: baseUrl,
    },
    copyrightHolder: {
      '@type': 'Organization',
      name: siteName,
    },
    copyrightYear: pubYear,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalUrl,
    },
    articleSection: categoryName,
    isAccessibleForFree: true,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <ReadingProgress />
      <ContentProtection canonicalUrl={canonicalUrl} siteName={siteName} />

      <div className="max-w-newspaper mx-auto px-4 py-6">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-5">
          <Link href="/" className="hover:text-[var(--accent)] font-medium">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <Link
            href={`/category/${article.category}`}
            className="hover:text-[var(--accent)] font-semibold text-slate-800 dark:text-slate-200"
          >
            {categoryName}
          </Link>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <article className="lg:col-span-8 jannah-card bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-5 sm:p-8 select-text">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <Link
                href={`/category/${article.category}`}
                className="inline-block bg-[var(--accent)] text-white text-[11px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-sm"
              >
                {categoryName}
              </Link>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                <BookOpen className="w-3.5 h-3.5 text-[var(--accent)]" />
                {estimateReadTime(article.body)}
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                <Eye className="w-3.5 h-3.5 text-[var(--accent)]" />
                {(Number(article.views || 0) + 1).toLocaleString()} views
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl md:text-[40px] font-extrabold leading-[1.14] text-slate-900 dark:text-white tracking-tight">
              {article.title}
            </h1>

            <p className="mt-3.5 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
              {article.excerpt}
            </p>

            <div className="mt-5 pb-4 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5 font-semibold text-slate-900 dark:text-slate-100">
                <User className="w-4 h-4 text-[var(--accent)]" />
                {article.author}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[var(--accent)]" />
                <Link
                  href={`/search?district=${encodeURIComponent(article.district)}`}
                  className="hover:text-[var(--accent)] hover:underline"
                >
                  {article.district}
                </Link>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[var(--accent)]" />
                <time dateTime={article.publishedAt}>{formatDateTime(article.publishedAt)}</time>
              </span>
            </div>

            <figure className="mt-5 mb-6">
              <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] overflow-hidden rounded-sm bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <NewsImage
                  src={article.featuredImage}
                  alt={article.title}
                  category={article.category}
                  slug={article.slug}
                  priority
                  className="w-full h-full object-cover"
                />
                <span className="pointer-events-none select-none absolute bottom-2.5 right-2.5 bg-black/65 backdrop-blur-sm text-white/90 text-[10px] font-semibold tracking-wider px-2.5 py-1 rounded-sm">
                  &copy; {siteName}
                </span>
              </div>
              <figcaption className="mt-2 text-xs sm:text-[13px] text-slate-600 dark:text-slate-400 italic leading-snug border-l-2 border-[var(--accent)] pl-2.5">
                {article.imageCaption || `${article.title} — ${siteName}`}
              </figcaption>
            </figure>

            {article.videoUrl && (
              <div className="mb-6">
                <div className="relative w-full aspect-video overflow-hidden rounded-sm bg-black border border-slate-200 dark:border-slate-700 shadow-sm">
                  {getYouTubeEmbedUrl(article.videoUrl) ? (
                    <iframe
                      src={getYouTubeEmbedUrl(article.videoUrl)}
                      title={article.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full border-0"
                    />
                  ) : (
                    <video
                      src={article.videoUrl}
                      poster={article.featuredImage || undefined}
                      controls
                      playsInline
                      preload="metadata"
                      controlsList="nodownload"
                      className="w-full h-full object-contain bg-black"
                    />
                  )}
                </div>
              </div>
            )}

            <ArticleBodyReader paragraphs={paragraphs} />

            {/* Copyright & DMCA Proof Box */}
            <div className="mt-8 p-4 rounded border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 text-xs text-slate-600 dark:text-slate-400">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                <span className="inline-flex items-center gap-2 font-bold uppercase tracking-wider text-slate-900 dark:text-slate-200">
                  <ShieldCheck className="w-4 h-4 text-[var(--accent)]" />
                  <span>Original Report &middot; DMCA Protected</span>
                  <a
                    href="https://www.dmca.com/Protection/Status.aspx?ID=75f8e735-6d19-4ca9-bf0f-85ba55beff35"
                    title="DMCA.com Protection Status"
                    className="dmca-badge inline-flex items-center"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      src="https://images.dmca.com/Badges/dmca_protected_sml_120m.png?ID=75f8e735-6d19-4ca9-bf0f-85ba55beff35"
                      alt="DMCA.com Protection Status"
                      className="h-5 w-auto"
                    />
                  </a>
                </span>
                <Link href="/dmca" className="font-bold text-[var(--accent)] hover:underline">
                  Copyright &amp; DMCA Policy &rarr;
                </Link>
              </div>
              <p className="leading-relaxed">
                &copy; {pubYear} {siteName}. First published on{' '}
                <time dateTime={article.publishedAt}>{article.publishedAt}</time>. Canonical ID:{' '}
                <code className="text-[11px] bg-white dark:bg-slate-800 px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700">
                  {article._id}
                </code>
                . Unauthorized copying or reposting without written credit is subject to DMCA takedown.
              </p>
            </div>

            <div className="mt-6 p-4 sm:p-5 rounded border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 flex items-start gap-4">
              <div className="w-11 h-11 rounded-full bg-[var(--accent)] text-white font-serif font-extrabold text-lg flex items-center justify-center shrink-0">
                {String(article.author || 'T').charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--accent)]">
                  Reported By
                </p>
                <p className="font-serif text-lg font-bold text-slate-900 dark:text-white">
                  {article.author}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                  Newsroom correspondent covering {categoryName} &amp; {article.district} affairs for {siteName}.
                </p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <Link
                href="/"
                className="inline-flex items-center gap-2 bg-slate-900 dark:bg-slate-800 hover:bg-[var(--accent)] text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Home</span>
              </Link>

              <Link
                href={`/category/${article.category}`}
                className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[var(--accent)] hover:underline"
              >
                <span>All {categoryName} Stories</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </article>

          <aside className="lg:col-span-4">
            <div className="sticky top-16 space-y-6">
              <div className="jannah-card border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-5">
                <div className="flex items-center gap-2 border-b-2 border-slate-900 dark:border-slate-700 pb-2 mb-4">
                  <span className="w-2 h-5 bg-[var(--accent)] inline-block" aria-hidden="true" />
                  <h2 className="font-serif text-xl font-bold text-slate-900 dark:text-white">Most Read</h2>
                </div>
                <ol className="divide-y divide-slate-200 dark:divide-slate-800">
                  {popular.map((item, idx) => (
                    <li key={item._id} className="py-3 first:pt-1">
                      <Link href={`/article/${item.slug}`} className="group flex items-start gap-3">
                        <span className="font-serif font-extrabold text-lg text-[var(--accent)] w-5 shrink-0">
                          {idx + 1}
                        </span>
                        <div className="min-w-0">
                          <h3 className="font-serif text-[15px] font-bold leading-snug text-slate-900 dark:text-slate-100 group-hover:text-[var(--accent)] transition-colors">
                            {item.title}
                          </h3>
                          <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                            {formatRelativeTime(item.publishedAt)}
                          </p>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <section className="mt-12 pt-7 border-t-2 border-slate-900 dark:border-slate-700">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-6 bg-[var(--accent)] inline-block" aria-hidden="true" />
                <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
                  More from {categoryName}
                </h2>
              </div>
              <Link
                href={`/category/${article.category}`}
                className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[var(--accent)] hover:underline"
              >
                <span>More</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {related.map((item) => (
                <article
                  key={item._id}
                  className="jannah-card border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] overflow-hidden"
                >
                  <Link href={`/article/${item.slug}`} className="group block h-full">
                    <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                      <NewsImage
                        src={item.featuredImage}
                        alt={item.title}
                        category={item.category}
                        slug={item.slug}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                    </div>
                    <div className="p-3.5">
                      <h3 className="font-serif text-base font-bold leading-snug text-slate-900 dark:text-white group-hover:text-[var(--accent)] transition-colors line-clamp-2">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                        {item.district} &middot; {formatRelativeTime(item.publishedAt)}
                      </p>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
