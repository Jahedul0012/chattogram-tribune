import Link from 'next/link';
import { Anchor, CloudSun, Clock, Ship, TrendingUp } from 'lucide-react';
import { getCategoryName } from '@/lib/data';
import { estimateReadTime, formatRelativeTime } from '@/lib/format';
import LatestPopularTabs from './LatestPopularTabs';
import NewsImage from './NewsImage';

function PortCityWidget() {
  return (
    <div className="jannah-card border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-4">
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2.5 mb-3">
        <h2 className="font-serif text-base font-bold text-slate-900 dark:text-white">
          Port City at a Glance
        </h2>
        <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[var(--accent)]">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
          Live Desk
        </span>
      </div>
      <ul className="space-y-2.5 text-xs text-slate-700 dark:text-slate-300">
        <li className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-medium text-slate-900 dark:text-slate-200">
            <CloudSun className="w-3.5 h-3.5 text-[var(--accent)]" />
            Chattogram Weather
          </span>
          <span className="font-semibold">26&deg;C &middot; Clear</span>
        </li>
        <li className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-medium text-slate-900 dark:text-slate-200">
            <Ship className="w-3.5 h-3.5 text-[var(--accent)]" />
            Outer Anchorage
          </span>
          <span className="font-semibold">42 Vessels</span>
        </li>
        <li className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-medium text-slate-900 dark:text-slate-200">
            <Anchor className="w-3.5 h-3.5 text-[var(--accent)]" />
            Karnaphuli High Tide
          </span>
          <span className="font-semibold">14:20 BST</span>
        </li>
        <li className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-medium text-slate-900 dark:text-slate-200">
            <TrendingUp className="w-3.5 h-3.5 text-[var(--accent)]" />
            CSE All Share
          </span>
          <span className="font-semibold text-emerald-600 dark:text-emerald-400">+0.62%</span>
        </li>
      </ul>
    </div>
  );
}

export default function HeroSection({
  heroStyle = 'jannah-mosaic',
  latestArticles = [],
  popularArticles = [],
  categories = [],
  showPortWidget = true,
}) {
  if (!latestArticles.length) return null;

  const mainLead = latestArticles.find((a) => a.lead) || latestArticles[0];
  const remaining = latestArticles.filter((a) => a._id !== mainLead?._id);

  if (heroStyle === 'editorial-3col') {
    const leftFeature = remaining.find((a) => a.featured) || remaining[0];
    const afterLeft = remaining.filter((a) => a._id !== leftFeature?._id);
    const leftSubStories = afterLeft.slice(0, 2);
    const horizontalCards = afterLeft.slice(2, 5);

    return (
      <>
        <section
          aria-label="Top Stories"
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-7 border-b border-slate-200 dark:border-slate-800"
        >
          {/* Left Column */}
          <div className="lg:col-span-3 order-2 lg:order-1 flex flex-col gap-5 lg:border-r lg:border-slate-200 dark:lg:border-slate-800 lg:pr-5">
            {leftFeature && (
              <article>
                <Link href={`/article/${leftFeature.slug}`} prefetch={false} className="group block">
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-sm bg-slate-100 dark:bg-slate-800 mb-2.5">
                    <NewsImage
                      src={leftFeature.featuredImage}
                      alt={leftFeature.title}
                      category={leftFeature.category}
                      slug={leftFeature.slug}
                      priority
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    />
                  </div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--accent)] mb-1">
                    {getCategoryName(leftFeature.category, categories)}
                  </p>
                  <h2 className="font-serif text-xl font-bold leading-snug text-slate-900 dark:text-white group-hover:text-[var(--accent)] transition-colors">
                    {leftFeature.title}
                  </h2>
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">
                    {leftFeature.excerpt}
                  </p>
                  <p className="mt-2 text-[11px] text-slate-500">
                    {formatRelativeTime(leftFeature.publishedAt)}
                  </p>
                </Link>
              </article>
            )}

            <div className="divide-y divide-slate-200 dark:divide-slate-800 border-t border-slate-200 dark:border-slate-800 pt-3 space-y-3">
              {leftSubStories.map((story) => (
                <article key={story._id} className="pt-3 first:pt-0">
                  <Link href={`/article/${story.slug}`} prefetch={false} className="group block">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--accent)] mb-0.5">
                      {getCategoryName(story.category, categories)}
                    </p>
                    <h3 className="font-serif text-base font-bold leading-snug text-slate-900 dark:text-white group-hover:text-[var(--accent)] transition-colors">
                      {story.title}
                    </h3>
                    <p className="mt-1 text-[11px] text-slate-500">
                      {story.district} &middot; {formatRelativeTime(story.publishedAt)}
                    </p>
                  </Link>
                </article>
              ))}
            </div>
          </div>

          {/* Centre Column */}
          <div className="lg:col-span-6 order-1 lg:order-2">
            <article>
              <Link href={`/article/${mainLead.slug}`} prefetch={false} className="group block">
                <div className="aspect-[16/10] w-full overflow-hidden rounded-sm bg-slate-100 dark:bg-slate-800 mb-3.5">
                  <NewsImage
                    src={mainLead.featuredImage}
                    alt={mainLead.title}
                    category={mainLead.category}
                    slug={mainLead.slug}
                    priority
                    className="w-full h-full object-cover group-hover:scale-[1.015] transition-transform duration-300"
                  />
                </div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--accent)] mb-1.5">
                  <span>{getCategoryName(mainLead.category, categories)}</span>
                  <span className="text-slate-300">&middot;</span>
                  <span className="text-slate-500 dark:text-slate-400 font-medium">{mainLead.district}</span>
                </div>
                <h1 className="font-serif text-2xl sm:text-3xl md:text-[34px] font-extrabold leading-[1.15] text-slate-900 dark:text-white group-hover:text-[var(--accent)] transition-colors">
                  {mainLead.title}
                </h1>
                <p className="mt-3 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                  {mainLead.excerpt}
                </p>
                <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                  By <span className="font-semibold text-slate-700 dark:text-slate-200">{mainLead.author}</span> &middot;{' '}
                  {formatRelativeTime(mainLead.publishedAt)} &middot; {mainLead.readTime || estimateReadTime(mainLead.body)}
                </p>
              </Link>
            </article>
          </div>

          {/* Right Sidebar */}
          <aside className="lg:col-span-3 order-3 flex flex-col gap-5 lg:border-l lg:border-slate-200 dark:lg:border-slate-800 lg:pl-5">
            {showPortWidget && <PortCityWidget />}
            <LatestPopularTabs latest={latestArticles} popular={popularArticles} />
          </aside>
        </section>

        {horizontalCards.length > 0 && (
          <section aria-label="Featured Highlights" className="py-7">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {horizontalCards.map((card) => (
                <article
                  key={card._id}
                  className="jannah-card border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] overflow-hidden"
                >
                  <Link href={`/article/${card.slug}`} prefetch={false} className="group flex flex-row md:flex-col lg:flex-row gap-3.5 p-3.5 h-full">
                    <div className="w-28 h-24 md:w-full md:h-40 lg:w-32 lg:h-28 shrink-0 overflow-hidden rounded-sm bg-slate-100 dark:bg-slate-800">
                      <NewsImage
                        src={card.featuredImage}
                        alt={card.title}
                        category={card.category}
                        slug={card.slug}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                    </div>
                    <div className="min-w-0 flex flex-col justify-between">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--accent)] mb-1">
                          {getCategoryName(card.category, categories)}
                        </p>
                        <h3 className="font-serif text-base font-bold leading-snug text-slate-900 dark:text-white group-hover:text-[var(--accent)] transition-colors line-clamp-3">
                          {card.title}
                        </h3>
                      </div>
                      <p className="mt-2 text-[11px] text-slate-500">
                        {card.district} &middot; {formatRelativeTime(card.publishedAt)}
                      </p>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </section>
        )}
      </>
    );
  }

  if (heroStyle === 'magazine-spotlight') {
    const sidePicks = remaining.slice(0, 3);
    const belowHighlights = remaining.slice(3, 7);

    return (
      <>
        <section aria-label="Magazine Spotlight" className="pb-7 border-b border-slate-200 dark:border-slate-800">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <article className="lg:col-span-8">
              <Link
                href={`/article/${mainLead.slug}`}
                prefetch={false}
                className="group relative block aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden rounded-md bg-slate-900 shadow-md"
              >
                <NewsImage
                  src={mainLead.featuredImage}
                  alt={mainLead.title}
                  category={mainLead.category}
                  slug={mainLead.slug}
                  priority
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
                  <div className="flex flex-wrap items-center gap-2 mb-2.5">
                    <span className="bg-[var(--accent)] text-white text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-sm">
                      {getCategoryName(mainLead.category, categories)}
                    </span>
                    <span className="bg-black/60 text-slate-200 text-[11px] font-semibold px-2 py-0.5 rounded-sm">
                      {mainLead.district}
                    </span>
                  </div>
                  <h1 className="font-serif text-2xl sm:text-4xl font-extrabold leading-[1.12] text-white group-hover:text-slate-100">
                    {mainLead.title}
                  </h1>
                  <p className="mt-2.5 text-sm text-slate-200 line-clamp-2 max-w-2xl hidden sm:block">
                    {mainLead.excerpt}
                  </p>
                  <p className="mt-3 text-xs text-slate-300">
                    By <span className="font-semibold text-white">{mainLead.author}</span> &middot;{' '}
                    {formatRelativeTime(mainLead.publishedAt)} &middot; {mainLead.readTime || estimateReadTime(mainLead.body)}
                  </p>
                </div>
              </Link>
            </article>

            <div className="lg:col-span-4 flex flex-col gap-3.5">
              {sidePicks.map((item) => (
                <article
                  key={item._id}
                  className="jannah-card flex-1 border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] overflow-hidden"
                >
                  <Link href={`/article/${item.slug}`} prefetch={false} className="group flex gap-3.5 p-3 h-full items-center">
                    <div className="w-28 h-24 shrink-0 overflow-hidden rounded-sm bg-slate-100 dark:bg-slate-800">
                      <NewsImage
                        src={item.featuredImage}
                        alt={item.title}
                        category={item.category}
                        slug={item.slug}
                        priority
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--accent)]">
                        {getCategoryName(item.category, categories)}
                      </span>
                      <h2 className="font-serif text-[15px] font-bold leading-snug text-slate-900 dark:text-white group-hover:text-[var(--accent)] line-clamp-3 mt-0.5">
                        {item.title}
                      </h2>
                      <p className="mt-1 text-[11px] text-slate-500">
                        {formatRelativeTime(item.publishedAt)}
                      </p>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section aria-label="Highlights and Live Desk" className="py-7 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {belowHighlights.map((card) => (
              <article
                key={card._id}
                className="jannah-card border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] overflow-hidden"
              >
                <Link href={`/article/${card.slug}`} prefetch={false} className="group block h-full">
                  <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                    <NewsImage
                      src={card.featuredImage}
                      alt={card.title}
                      category={card.category}
                      slug={card.slug}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--accent)] mb-1">
                      {getCategoryName(card.category, categories)}
                    </p>
                    <h3 className="font-serif text-lg font-bold leading-snug text-slate-900 dark:text-white group-hover:text-[var(--accent)] line-clamp-2">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                      {card.excerpt}
                    </p>
                  </div>
                </Link>
              </article>
            ))}
          </div>

          <aside className="lg:col-span-4 flex flex-col gap-5">
            {showPortWidget && <PortCityWidget />}
            <LatestPopularTabs latest={latestArticles} popular={popularArticles} />
          </aside>
        </section>
      </>
    );
  }

  // Default: Signature JANNAH 5-Card Asymmetric Bento Mosaic + Featured Highlights & Sidebar
  const mosaicTiles = remaining.slice(0, 4);
  const stripCards = remaining.slice(4, 8);

  return (
    <>
      <section aria-label="Top Stories Mosaic" className="pb-7">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
          {/* Main Lead Hero Card (Left 7 cols) */}
          <article className="lg:col-span-7">
            <Link
              href={`/article/${mainLead.slug}`}
              prefetch={false}
              className="group relative block min-h-[340px] sm:min-h-[430px] lg:h-[464px] w-full overflow-hidden rounded-sm bg-slate-900 shadow-md"
            >
              <NewsImage
                src={mainLead.featuredImage}
                alt={mainLead.title}
                category={mainLead.category}
                slug={mainLead.slug}
                priority
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/10" />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
                <div className="flex flex-wrap items-center gap-2 mb-2.5">
                  <span className="bg-[var(--accent)] text-white text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-sm">
                    {getCategoryName(mainLead.category, categories)}
                  </span>
                  <span className="bg-white/15 backdrop-blur-sm text-white text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-sm">
                    {mainLead.district}
                  </span>
                </div>
                <h1 className="font-serif text-2xl sm:text-3xl md:text-[34px] font-extrabold leading-[1.15] text-white group-hover:text-slate-100">
                  {mainLead.title}
                </h1>
                <p className="mt-2.5 text-sm text-slate-200 line-clamp-2 max-w-2xl hidden sm:block">
                  {mainLead.excerpt}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-300">
                  <span className="font-semibold text-white">{mainLead.author}</span>
                  <span>&bull;</span>
                  <span>{formatRelativeTime(mainLead.publishedAt)}</span>
                  <span className="hidden sm:inline">&bull;</span>
                  <span className="hidden sm:inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {mainLead.readTime || estimateReadTime(mainLead.body)}
                  </span>
                </div>
              </div>
            </Link>
          </article>

          {/* Right 2x2 Bento Mosaic Tiles (5 cols) */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {mosaicTiles.map((tile) => (
              <article key={tile._id}>
                <Link
                  href={`/article/${tile.slug}`}
                  prefetch={false}
                  className="group relative block h-52 sm:h-56 lg:h-[226px] w-full overflow-hidden rounded-sm bg-slate-900 shadow-sm"
                >
                  <NewsImage
                    src={tile.featuredImage}
                    alt={tile.title}
                    category={tile.category}
                    slug={tile.slug}
                    priority
                    className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4">
                    <span className="inline-block bg-[var(--accent)] text-white text-[9px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-sm mb-1.5">
                      {getCategoryName(tile.category, categories)}
                    </span>
                    <h2 className="font-serif text-[15px] sm:text-base font-bold leading-snug text-white group-hover:text-slate-200 line-clamp-3">
                      {tile.title}
                    </h2>
                    <p className="mt-1 text-[10px] text-slate-300">
                      {tile.district} &middot; {formatRelativeTime(tile.publishedAt)}
                    </p>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Highlights + Jannah Sidebar */}
      <section aria-label="Editor Picks and Live Desk" className="py-5 border-t border-slate-200 dark:border-slate-800">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8">
            <div className="flex items-center justify-between border-b-2 border-slate-900 dark:border-slate-700 pb-2 mb-5">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-6 bg-[var(--accent)] inline-block" aria-hidden="true" />
                <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
                  Top Dispatches
                </h2>
              </div>
              <Link
                href="/search"
                prefetch={false}
                className="text-xs font-bold uppercase tracking-wider text-[var(--accent)] hover:underline"
              >
                All Stories
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {stripCards.map((card) => (
                <article
                  key={card._id}
                  className="jannah-card border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] overflow-hidden"
                >
                  <Link href={`/article/${card.slug}`} prefetch={false} className="group block h-full">
                    <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                      <NewsImage
                        src={card.featuredImage}
                        alt={card.title}
                        category={card.category}
                        slug={card.slug}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4">
                      <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider mb-1.5">
                        <span className="text-[var(--accent)]">
                          {getCategoryName(card.category, categories)}
                        </span>
                        <span className="text-slate-400">{card.readTime || estimateReadTime(card.body)}</span>
                      </div>
                      <h3 className="font-serif text-lg font-bold leading-snug text-slate-900 dark:text-white group-hover:text-[var(--accent)] transition-colors line-clamp-2">
                        {card.title}
                      </h3>
                      <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                        {card.excerpt}
                      </p>
                      <p className="mt-2.5 text-[11px] text-slate-500 dark:text-slate-400">
                        {card.district} &middot; {formatRelativeTime(card.publishedAt)}
                      </p>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-4 flex flex-col gap-5">
            {showPortWidget && <PortCityWidget />}
            <LatestPopularTabs latest={latestArticles} popular={popularArticles} />
          </aside>
        </div>
      </section>
    </>
  );
}
