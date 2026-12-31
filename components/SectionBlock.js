import Link from 'next/link';
import { ChevronRight, Clock } from 'lucide-react';
import NewsImage from './NewsImage';
import { estimateReadTime, formatRelativeTime } from '@/lib/format';

export default function SectionBlock({
  title,
  slug,
  articles = [],
  moreHref,
  variant = 'classic',
}) {
  if (!articles.length) return null;
  const targetHref = moreHref || `/category/${slug}`;
  const isDarkShowcase = variant === 'dark-showcase';

  if (isDarkShowcase) {
    const [lead, ...rest] = articles;
    const cards = rest.slice(0, 4);
    return (
      <section className="my-8 -mx-4 px-4 sm:mx-0 sm:px-7 py-8 bg-[#0B0F19] text-white jannah-card border border-slate-800">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-6">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-6 bg-[var(--accent)] inline-block" aria-hidden="true" />
            <h2 className="font-serif text-2xl sm:text-[26px] font-bold text-white tracking-tight">
              <Link href={targetHref} prefetch={false} className="hover:text-[var(--accent)] transition-colors">
                {title}
              </Link>
            </h2>
          </div>

          <Link
            href={targetHref}
            prefetch={false}
            className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[var(--accent)] hover:text-white transition-colors"
          >
            <span>View All</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <article className="lg:col-span-6">
            <Link
              href={`/article/${lead.slug}`}
              prefetch={false}
              className="group relative block aspect-[16/10] w-full overflow-hidden rounded-sm bg-slate-900"
            >
              <NewsImage
                src={lead.featuredImage}
                alt={lead.title}
                category={lead.category}
                slug={lead.slug}
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <span className="inline-block bg-[var(--accent)] text-white text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-sm mb-2">
                  {lead.district}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-bold leading-snug text-white group-hover:text-slate-200 transition-colors">
                  {lead.title}
                </h3>
                <p className="mt-2 text-xs text-slate-300 line-clamp-2 hidden sm:block">
                  {lead.excerpt}
                </p>
              </div>
            </Link>
          </article>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {cards.map((item) => (
              <article
                key={item._id}
                className="bg-slate-900/80 border border-slate-800 hover:border-slate-700 rounded-sm overflow-hidden transition-colors"
              >
                <Link href={`/article/${item.slug}`} prefetch={false} className="group block h-full">
                  <div className="aspect-[16/9] w-full overflow-hidden bg-slate-800">
                    <NewsImage
                      src={item.featuredImage}
                      alt={item.title}
                      category={item.category}
                      slug={item.slug}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <div className="p-3.5">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--accent)] mb-1">
                      {item.district}
                    </p>
                    <h3 className="font-serif text-[15px] font-bold leading-snug text-white group-hover:text-[var(--accent)] transition-colors line-clamp-2">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[11px] text-slate-400">
                      {formatRelativeTime(item.publishedAt)}
                    </p>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (variant === 'grid3') {
    const cards = articles.slice(0, 3);
    return (
      <section className="py-7 border-t border-slate-200 dark:border-slate-800">
        <div className="flex items-center justify-between border-b-2 border-slate-900 dark:border-slate-700 pb-2 mb-5">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-6 bg-[var(--accent)] inline-block" aria-hidden="true" />
            <h2 className="font-serif text-2xl sm:text-[26px] font-bold text-slate-900 dark:text-white tracking-tight">
              <Link href={targetHref} prefetch={false} className="hover:text-[var(--accent)] transition-colors">
                {title}
              </Link>
            </h2>
          </div>

          <Link
            href={targetHref}
            prefetch={false}
            className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[var(--accent)] hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            <span>More</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((item) => (
            <article
              key={item._id}
              className="jannah-card border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] overflow-hidden"
            >
              <Link href={`/article/${item.slug}`} prefetch={false} className="group block h-full">
                <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                  <NewsImage
                    src={item.featuredImage}
                    alt={item.title}
                    category={item.category}
                    slug={item.slug}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-wider mb-1.5">
                    <span className="text-[var(--accent)]">{item.district}</span>
                    <span className="text-slate-400 inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {item.readTime || estimateReadTime(item.body)}
                    </span>
                  </div>
                  <h3 className="font-serif text-lg font-bold leading-snug text-slate-900 dark:text-white group-hover:text-[var(--accent)] transition-colors line-clamp-2">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                    {item.excerpt}
                  </p>
                  <p className="mt-2.5 text-[11px] text-slate-500 dark:text-slate-400">
                    By {item.author} &middot; {formatRelativeTime(item.publishedAt)}
                  </p>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>
    );
  }

  const [lead, ...rest] = articles;
  const sideCards = rest.slice(0, 4);

  return (
    <section className="py-7 border-t border-slate-200 dark:border-slate-800">
      <div className="flex items-center justify-between border-b-2 border-slate-900 dark:border-slate-700 pb-2 mb-5">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-6 bg-[var(--accent)] inline-block" aria-hidden="true" />
          <h2 className="font-serif text-2xl sm:text-[26px] font-bold text-slate-900 dark:text-white tracking-tight">
            <Link href={targetHref} prefetch={false} className="hover:text-[var(--accent)] transition-colors">
              {title}
            </Link>
          </h2>
        </div>

        <Link
          href={targetHref}
          className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[var(--accent)] hover:text-slate-900 dark:hover:text-white transition-colors"
        >
          <span>More</span>
          <ChevronRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Section Lead Story */}
        <article className="lg:col-span-5 jannah-card border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] overflow-hidden flex flex-col">
          <Link href={`/article/${lead.slug}`} prefetch={false} className="group block h-full">
            <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
              <NewsImage
                src={lead.featuredImage}
                alt={lead.title}
                category={lead.category}
                slug={lead.slug}
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
              />
            </div>
            <div className="p-4 sm:p-5">
              <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider mb-1.5">
                <span className="text-[var(--accent)]">{lead.district}</span>
                <span className="text-slate-400">{lead.readTime || estimateReadTime(lead.body)}</span>
              </div>
              <h3 className="font-serif text-xl sm:text-2xl font-bold leading-snug text-slate-900 dark:text-white group-hover:text-[var(--accent)] transition-colors">
                {lead.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                {lead.excerpt}
              </p>
              <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                By {lead.author} &middot; {formatRelativeTime(lead.publishedAt)}
              </p>
            </div>
          </Link>
        </article>

        {/* Side Section Cards */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {sideCards.map((item) => (
            <article
              key={item._id}
              className="jannah-card border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] overflow-hidden flex flex-col"
            >
              <Link href={`/article/${item.slug}`} prefetch={false} className="group block h-full">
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
                  <h3 className="font-serif text-[16px] font-bold leading-snug text-slate-900 dark:text-white group-hover:text-[var(--accent)] transition-colors line-clamp-2">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                    {item.excerpt}
                  </p>
                  <p className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">
                    {item.district} &middot; {formatRelativeTime(item.publishedAt)}
                  </p>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
