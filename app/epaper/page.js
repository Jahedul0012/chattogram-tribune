import Link from 'next/link';
import { ChevronRight, Newspaper } from 'lucide-react';
import { getArticles, getCategories, getCategoryName } from '@/lib/data';
import { formatFullDate } from '@/lib/format';
import NewsImage from '@/components/NewsImage';

export const revalidate = 60;

export const metadata = {
  title: 'E-Paper — Front Page Edition',
  description: "Read today's broadsheet front page digital edition of Jahedul Islam Hridoy Tribune.",
  alternates: {
    canonical: '/epaper',
  },
  openGraph: {
    url: 'https://jahedulislamhridoy.com/epaper',
  },
};

export default async function EPaperPage() {
  const [articles, categories] = await Promise.all([
    getArticles({ sort: 'latest', limit: 10, summaryOnly: true }),
    getCategories(),
  ]);

  const [lead, ...rest] = articles;
  const today = formatFullDate(new Date());

  return (
    <div className="max-w-newspaper mx-auto px-4 py-6">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-4">
        <Link href="/" className="hover:text-[var(--accent)] font-medium">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <span className="text-slate-900 dark:text-slate-100 font-semibold">E-Paper</span>
      </nav>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-slate-900 dark:border-slate-700 pb-4 mb-6">
        <div className="flex items-center gap-2.5">
          <Newspaper className="w-6 h-6 text-[var(--accent)]" />
          <div>
            <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
              Jahedul Islam Hridoy Tribune E-Paper
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Digital Front Page Edition &middot; {today}
            </p>
          </div>
        </div>
        <Link
          href="/"
          className="inline-block bg-slate-900 dark:bg-slate-800 hover:bg-[var(--accent)] text-white text-xs font-bold uppercase tracking-wider px-4 py-2 rounded transition-colors self-start sm:self-auto"
        >
          Live Web Edition
        </Link>
      </div>

      {/* Broadsheet Front Page Frame */}
      <div className="border-2 border-slate-900 dark:border-slate-700 bg-[#FCFCFA] dark:bg-[#111827] p-4 sm:p-8 shadow-sm">
        <div className="text-center border-b-4 border-double border-slate-900 dark:border-slate-700 pb-4 mb-6">
          <p className="text-[11px] uppercase tracking-[0.25em] text-slate-600 dark:text-slate-400 mb-1">
            Page 1 &middot; Port City Broadsheet Edition &middot; {today}
          </p>
          <p className="font-serif font-black text-2xl sm:text-4xl md:text-5xl tracking-tight">
            <span className="text-slate-900 dark:text-white">Jahedul Islam Hridoy</span>{' '}
            <span className="text-[var(--accent)]">Tribune</span>
          </p>
          <p className="text-xs uppercase tracking-[0.22em] text-slate-600 dark:text-slate-400 mt-1">
            Voice of the Port City
          </p>
        </div>

        {lead && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-6 border-b border-slate-300 dark:border-slate-700">
            <div className="lg:col-span-8 lg:border-r lg:border-slate-300 dark:lg:border-slate-700 lg:pr-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--accent)] mb-1">
                Front Page Lead &middot; {getCategoryName(lead.category, categories)}
              </p>
              <Link href={`/article/${lead.slug}`} prefetch={false} className="group block">
                <h2 className="font-serif text-2xl sm:text-4xl font-extrabold leading-tight text-slate-900 dark:text-white group-hover:text-[var(--accent)] transition-colors">
                  {lead.title}
                </h2>
                <div className="my-4 aspect-[16/9] overflow-hidden bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                  <NewsImage
                    src={lead.featuredImage}
                    alt={lead.title}
                    category={lead.category}
                    slug={lead.slug}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                  {lead.excerpt}
                </p>
                <span className="inline-block mt-3 text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                  Read Full Story &rarr;
                </span>
              </Link>
            </div>

            <div className="lg:col-span-4 divide-y divide-slate-300 dark:divide-slate-700">
              {rest.slice(0, 4).map((story) => (
                <article key={story._id} className="py-3.5 first:pt-0">
                  <Link href={`/article/${story.slug}`} prefetch={false} className="group block">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--accent)] mb-0.5">
                      {getCategoryName(story.category, categories)}
                    </p>
                    <h3 className="font-serif text-lg font-bold leading-snug text-slate-900 dark:text-white group-hover:text-[var(--accent)] transition-colors">
                      {story.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 line-clamp-2">{story.excerpt}</p>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-6">
          {rest.slice(4, 8).map((story) => (
            <article key={story._id} className="border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-200 dark:border-slate-700">
              <Link href={`/article/${story.slug}`} prefetch={false} className="group block">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--accent)] mb-1">
                  {story.district}
                </p>
                <h3 className="font-serif text-base font-bold leading-snug text-slate-900 dark:text-white group-hover:text-[var(--accent)] transition-colors">
                  {story.title}
                </h3>
                <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400 line-clamp-2">{story.excerpt}</p>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
