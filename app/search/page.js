import Link from 'next/link';
import { ChevronRight, Search } from 'lucide-react';
import { getArticles, getCategories, getCategoryName } from '@/lib/data';
import { DISTRICTS } from '@/lib/demo';
import { formatShortDate } from '@/lib/format';
import NewsImage from '@/components/NewsImage';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Search Stories',
  description: 'Search Jahedul Islam Hridoy Tribune news archive by keyword, district, or section.',
  alternates: {
    canonical: '/search',
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default async function SearchPage({ searchParams }) {
  const q = (searchParams?.q || '').trim();
  const district = (searchParams?.district || '').trim();
  const category = (searchParams?.category || '').trim();

  const [results, categories] = await Promise.all([
    getArticles({
      search: q || undefined,
      district: district || undefined,
      category: category || undefined,
      sort: 'latest',
    }),
    getCategories(),
  ]);

  return (
    <div className="max-w-newspaper mx-auto px-4 py-6">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-4">
        <Link href="/" className="hover:text-[var(--accent)] font-medium">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <span className="text-slate-900 dark:text-slate-100 font-semibold">Search</span>
      </nav>

      <header className="border-b-2 border-slate-900 dark:border-slate-700 pb-4 mb-6">
        <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
          Search Jahedul Islam Hridoy Tribune
        </h1>
        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
          Filter stories across the Port City, all 11 districts of Chattogram Division, and national or international desks.
        </p>
      </header>

      <form
        action="/search"
        method="GET"
        className="jannah-card grid grid-cols-1 md:grid-cols-12 gap-3 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-4 mb-8"
      >
        <div className="md:col-span-5">
          <label htmlFor="search-q" className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
            Keyword
          </label>
          <input
            id="search-q"
            name="q"
            type="search"
            defaultValue={q}
            placeholder="e.g. Bay Terminal, Karnaphuli, Tigers, RMG..."
            className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded px-3 py-2 text-sm focus:outline-none focus:border-[var(--accent)]"
          />
        </div>

        <div className="md:col-span-3">
          <label htmlFor="search-district" className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
            District
          </label>
          <select
            id="search-district"
            name="district"
            defaultValue={district}
            className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded px-3 py-2 text-sm focus:outline-none focus:border-[var(--accent)]"
          >
            <option value="">All Districts</option>
            {DISTRICTS.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <label htmlFor="search-category" className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
            Section
          </label>
          <select
            id="search-category"
            name="category"
            defaultValue={category}
            className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded px-3 py-2 text-sm focus:outline-none focus:border-[var(--accent)]"
          >
            <option value="">All Sections</option>
            {categories.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2 flex items-end">
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 bg-[var(--accent)] hover:bg-[var(--accent-dark)] text-white text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded transition-colors"
          >
            <Search className="w-4 h-4" />
            <span>Search</span>
          </button>
        </div>
      </form>

      <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
        <p className="text-sm text-slate-700 dark:text-slate-300">
          Showing <span className="font-bold text-slate-900 dark:text-white">{results.length}</span>{' '}
          {results.length === 1 ? 'story' : 'stories'}
          {q ? ` for "${q}"` : ''}
          {district ? ` in ${district}` : ''}
          {category ? ` · ${getCategoryName(category, categories)}` : ''}
        </p>
        {(q || district || category) && (
          <Link href="/search" className="text-xs font-semibold text-[var(--accent)] hover:underline">
            Clear filters
          </Link>
        )}
      </div>

      {results.length === 0 ? (
        <div className="jannah-card border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-10 text-center">
          <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-white mb-2">
            No matching stories found
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-5">
            Try a broader keyword or clear the district/section filter.
          </p>
          <Link
            href="/search"
            className="inline-block bg-slate-900 hover:bg-[var(--accent)] text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded transition-colors"
          >
            View All Stories
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {results.map((article) => (
            <article
              key={article._id}
              className="jannah-card border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-4"
            >
              <Link
                href={`/article/${article.slug}`}
                className="group grid grid-cols-1 sm:grid-cols-12 gap-4 items-start"
              >
                <div className="sm:col-span-4 md:col-span-3 aspect-[16/10] overflow-hidden rounded-sm bg-slate-100 dark:bg-slate-800">
                  <NewsImage
                    src={article.featuredImage}
                    alt={article.title}
                    category={article.category}
                    slug={article.slug}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="sm:col-span-8 md:col-span-9">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--accent)] mb-1">
                    {getCategoryName(article.category, categories)} &middot; {article.district}
                  </p>
                  <h2 className="font-serif text-xl sm:text-2xl font-bold leading-snug text-slate-900 dark:text-white group-hover:text-[var(--accent)] transition-colors">
                    {article.title}
                  </h2>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                    {article.excerpt}
                  </p>
                  <p className="mt-2 text-xs text-slate-500">
                    By {article.author} &middot; {formatShortDate(article.publishedAt)}
                  </p>
                </div>
              </Link>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
