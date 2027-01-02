import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { getArticles, getCategories, getCategoryBySlug, getCategoryName } from '@/lib/data';
import { estimateReadTime, formatRelativeTime, formatShortDate } from '@/lib/format';
import NewsImage from '@/components/NewsImage';

export const revalidate = 60;

export async function generateMetadata({ params }) {
  const slug = decodeURIComponent(params.slug).toLowerCase();
  const categories = await getCategories();
  const title = getCategoryName(slug, categories);
  return {
    title: `${title} News`,
    description: `Latest ${title} news, reports, and analysis from Jahedul Islam Hridoy Tribune.`,
    alternates: {
      canonical: `/category/${encodeURIComponent(slug)}`,
    },
    openGraph: {
      url: `https://jahedulislamhridoy.com/category/${encodeURIComponent(slug)}`,
    },
  };
}

export default async function CategoryPage({ params }) {
  const slug = decodeURIComponent(params.slug).toLowerCase();
  const [categoryInfo, categoryArticles, popularArticles, allCategories] = await Promise.all([
    getCategoryBySlug(slug),
    getArticles({ category: slug, sort: 'latest', summaryOnly: true }),
    getArticles({ sort: 'popular', limit: 6, summaryOnly: true }),
    getCategories(),
  ]);

  const title = categoryInfo?.name || getCategoryName(slug, allCategories);
  const description =
    categoryInfo?.description ||
    `Complete coverage and latest dispatches in ${title} from Jahedul Islam Hridoy Tribune.`;

  const [leadStory, ...gridStories] = categoryArticles;

  return (
    <div className="max-w-newspaper mx-auto px-4 py-6">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-4">
        <Link href="/" className="hover:text-[var(--accent)] font-medium">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <span className="text-slate-900 dark:text-slate-100 font-semibold">{title}</span>
      </nav>

      <header className="border-b-2 border-slate-900 dark:border-slate-700 pb-4 mb-7">
        <div className="flex items-center gap-3">
          <span className="w-3 h-8 bg-[var(--accent)] inline-block shrink-0" aria-hidden="true" />
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {title}
          </h1>
        </div>
        <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl">{description}</p>
      </header>

      {categoryArticles.length === 0 ? (
        <div className="jannah-card border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-10 text-center">
          <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-white mb-2">
            No stories published in {title} yet
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-5">
            Explore other sections or browse all published stories across Jahedul Islam Hridoy Tribune.
          </p>
          <Link
            href="/"
            className="inline-block bg-[var(--accent)] hover:bg-[var(--accent-dark)] text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded transition-colors"
          >
            Back to Home
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8">
            {leadStory && (
              <article className="jannah-card border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] overflow-hidden mb-7">
                <Link href={`/article/${leadStory.slug}`} prefetch={false} className="group block">
                  <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                    <NewsImage
                      src={leadStory.featuredImage}
                      alt={leadStory.title}
                      category={leadStory.category}
                      slug={leadStory.slug}
                      priority
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    />
                  </div>
                  <div className="p-5 sm:p-6">
                    <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider mb-1.5">
                      <span className="text-[var(--accent)]">{leadStory.district}</span>
                      <span className="text-slate-400">{leadStory.readTime || estimateReadTime(leadStory.body)}</span>
                    </div>
                    <h2 className="font-serif text-2xl sm:text-3xl font-extrabold leading-tight text-slate-900 dark:text-white group-hover:text-[var(--accent)] transition-colors">
                      {leadStory.title}
                    </h2>
                    <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                      {leadStory.excerpt}
                    </p>
                    <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                      By <span className="font-semibold text-slate-700 dark:text-slate-200">{leadStory.author}</span> &middot;{' '}
                      {formatShortDate(leadStory.publishedAt)}
                    </p>
                  </div>
                </Link>
              </article>
            )}

            {gridStories.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {gridStories.map((article) => (
                  <article
                    key={article._id}
                    className="jannah-card border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] overflow-hidden"
                  >
                    <Link href={`/article/${article.slug}`} prefetch={false} className="group block h-full">
                      <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                        <NewsImage
                          src={article.featuredImage}
                          alt={article.title}
                          category={article.category}
                          slug={article.slug}
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                        />
                      </div>
                      <div className="p-4">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--accent)] mb-1">
                          {article.district}
                        </p>
                        <h3 className="font-serif text-lg sm:text-xl font-bold leading-snug text-slate-900 dark:text-white group-hover:text-[var(--accent)] transition-colors">
                          {article.title}
                        </h3>
                        <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                          {article.excerpt}
                        </p>
                        <p className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">
                          By {article.author} &middot; {formatRelativeTime(article.publishedAt)}
                        </p>
                      </div>
                    </Link>
                  </article>
                ))}
              </div>
            )}
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-16 space-y-6">
              <div className="jannah-card border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-5">
                <div className="flex items-center gap-2 border-b-2 border-slate-900 dark:border-slate-700 pb-2 mb-4">
                  <span className="w-2 h-5 bg-[var(--accent)] inline-block" aria-hidden="true" />
                  <h2 className="font-serif text-xl font-bold text-slate-900 dark:text-white">Most Read</h2>
                </div>

                <ol className="divide-y divide-slate-200 dark:divide-slate-800">
                  {popularArticles.map((art, index) => (
                    <li key={art._id} className="py-3.5 first:pt-1">
                      <Link href={`/article/${art.slug}`} prefetch={false} className="group flex items-start gap-3">
                        <span className="font-serif font-extrabold text-xl leading-none text-[var(--accent)] w-6 shrink-0">
                          {index + 1}
                        </span>
                        <div className="min-w-0">
                          <h3 className="font-serif text-[15px] font-bold leading-snug text-slate-900 dark:text-slate-100 group-hover:text-[var(--accent)] transition-colors">
                            {art.title}
                          </h3>
                          <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                            {getCategoryName(art.category, allCategories)} &middot;{' '}
                            {formatRelativeTime(art.publishedAt)}
                          </p>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="jannah-card p-5 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800">
                <h3 className="font-serif text-base font-bold text-slate-900 dark:text-white mb-3">
                  Explore Other Sections
                </h3>
                <div className="flex flex-wrap gap-2">
                  {allCategories.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/category/${cat.slug}`}
                      prefetch={false}
                      className={`text-xs px-2.5 py-1 rounded border transition-colors ${
                        cat.slug === slug
                          ? 'bg-[var(--accent)] text-white border-[var(--accent)]'
                          : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-[var(--accent)] hover:text-[var(--accent)]'
                      }`}
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
