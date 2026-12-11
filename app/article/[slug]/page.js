import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, BookOpen, ChevronRight, Clock, MapPin, User } from 'lucide-react';
import { getArticleBySlug, getArticles, getCategories, getCategoryName } from '@/lib/data';
import { estimateReadTime, formatDateTime, formatRelativeTime } from '@/lib/format';
import NewsImage from '@/components/NewsImage';
import ReadingProgress from '@/components/ReadingProgress';
import ArticleBodyReader from '@/components/ArticleBodyReader';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  const article = await getArticleBySlug(params.slug);
  if (!article) {
    return { title: 'Story Not Found' };
  }
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function ArticlePage({ params }) {
  const [article, categories] = await Promise.all([
    getArticleBySlug(params.slug),
    getCategories(),
  ]);

  if (!article) {
    notFound();
  }

  const categoryName = getCategoryName(article.category, categories);

  const [sameCategory, popular] = await Promise.all([
    getArticles({ category: article.category, sort: 'latest', limit: 6 }),
    getArticles({ sort: 'popular', limit: 5 }),
  ]);

  const related = sameCategory.filter((a) => a.slug !== article.slug).slice(0, 4);
  const paragraphs = article.body
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <>
      <ReadingProgress />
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
          <article className="lg:col-span-8 jannah-card bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-5 sm:p-8">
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
              <div className="w-full aspect-[16/10] sm:aspect-[16/9] overflow-hidden rounded-sm bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <NewsImage
                  src={article.featuredImage}
                  alt={article.title}
                  category={article.category}
                  slug={article.slug}
                  priority
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="mt-2 text-xs sm:text-[13px] text-slate-600 dark:text-slate-400 italic leading-snug border-l-2 border-[var(--accent)] pl-2.5">
                {article.imageCaption || `${article.title} — Jahedul Islam Hridoy Tribune`}
              </figcaption>
            </figure>

            <ArticleBodyReader paragraphs={paragraphs} />

            <div className="mt-9 p-4 sm:p-5 rounded border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 flex items-start gap-4">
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
                  Newsroom correspondent covering {categoryName} &amp; {article.district} affairs for Jahedul Islam Hridoy Tribune.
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
