import Link from 'next/link';
import { Newspaper } from 'lucide-react';
import { getArticles, getCategories, getSettings } from '@/lib/data';
import { resolveThemeConfig } from '@/lib/themes';
import LatestTicker from '@/components/LatestTicker';
import HeroSection from '@/components/HeroSection';
import AreaNewsWidget from '@/components/AreaNewsWidget';
import SectionBlock from '@/components/SectionBlock';

export const revalidate = 60;

export const metadata = {
  title: 'News Portal & Articles | Jahedul Islam Hridoy (জাহিদুল ইসলাম হৃদয়)',
  description:
    'Independent digital news portal covering Bangladesh, Chattogram, Business, Sports, Opinion, and Culture.',
  alternates: {
    canonical: '/news',
  },
  openGraph: {
    url: 'https://jahedulislamhridoy.com/news',
  },
};

const NEWS_SECTIONS = [
  { title: 'Chattogram', slug: 'chattogram', variant: 'classic' },
  { title: 'Bangladesh', slug: 'bangladesh', variant: 'grid3' },
  { title: 'Business', slug: 'business', variant: 'grid3' },
  { title: 'Port & Trade', slug: 'port-and-trade', variant: 'classic' },
  { title: 'Opinion', slug: 'opinion', variant: 'dark-showcase' },
  { title: 'Sports', slug: 'sports', variant: 'grid3' },
  { title: 'Coast & Hills', slug: 'coast-and-hills', variant: 'classic' },
  { title: 'Education', slug: 'education', variant: 'grid3' },
  { title: 'World', slug: 'world', variant: 'classic' },
  { title: 'Showtime', slug: 'showtime', variant: 'grid3' },
  { title: 'Magazine', slug: 'magazine', variant: 'grid3' },
];

// Strictly return articles belonging ONLY to this category (never duplicate other categories as filler)
function getStrictCategoryArticles(allArticles, slug, count = 5) {
  return allArticles
    .filter((a) => String(a.category || '').toLowerCase() === slug)
    .slice(0, count);
}

export default async function NewsPortalPage() {
  const [latestArticles, categories, settings] = await Promise.all([
    getArticles({ sort: 'latest', summaryOnly: true }),
    getCategories(),
    getSettings(),
  ]);
  const popularArticles = [...latestArticles]
    .sort((a, b) => Number(b.views || 0) - Number(a.views || 0))
    .slice(0, 8);

  const theme = resolveThemeConfig(settings);

  // Only show categories in the pill bar that actually have published articles
  const populatedSlugs = new Set(latestArticles.map((a) => String(a.category || '').toLowerCase()));
  const activeCategories = categories.filter((c) => populatedSlugs.has(c.slug));

  return (
    <div>
      {theme.showTicker && <LatestTicker articles={latestArticles} />}

      {/* Dedicated News Portal Masthead & Non-Clipping Wrapping Category Bar */}
      <div className="bg-slate-50 dark:bg-[#0B0F19] border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-newspaper mx-auto px-4 py-5 flex flex-col gap-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-lg bg-[var(--accent)] text-white inline-flex items-center justify-center shrink-0">
                <Newspaper className="w-4 h-4" />
              </span>
              <div>
                <h1 className="font-serif text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white leading-tight">
                  Independent News Portal
                </h1>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Verified reports, articles &amp; updates &middot; Separate from the main portfolio
                </p>
              </div>
            </div>
            <Link
              href="/epaper"
              prefetch={false}
              className="rounded-full bg-slate-900 dark:bg-slate-800 hover:bg-[var(--accent)] text-white text-xs font-bold uppercase tracking-wider px-4 py-2 transition-colors"
            >
              Read E-Paper
            </Link>
          </div>

          {/* Wrapping Category Pills (never clips at 1043px or any tablet/desktop width) */}
          <nav aria-label="News categories" className="flex flex-wrap items-center gap-2">
            <Link
              href="/news"
              prefetch={false}
              className="rounded-full bg-[var(--accent)] text-white text-xs font-bold px-3.5 py-1.5"
            >
              All Stories ({latestArticles.length})
            </Link>
            {activeCategories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/category/${cat.slug}`}
                prefetch={false}
                className="rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-[var(--accent)] hover:text-[var(--accent)] text-slate-700 dark:text-slate-200 text-xs font-semibold px-3.5 py-1.5 transition-colors"
              >
                {cat.name}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      <div className="max-w-newspaper mx-auto px-4 pt-6 pb-8">
        <HeroSection
          heroStyle={theme.heroStyle}
          latestArticles={latestArticles}
          popularArticles={popularArticles}
          categories={categories}
          showPortWidget={theme.showPortWidget}
        />

        <AreaNewsWidget />

        {NEWS_SECTIONS.map((sec) => {
          const secArticles = getStrictCategoryArticles(
            latestArticles,
            sec.slug,
            sec.variant === 'grid3' ? 3 : 5
          );
          if (!secArticles.length) return null;
          return (
            <SectionBlock
              key={sec.slug}
              title={sec.title}
              slug={sec.slug}
              variant={sec.variant}
              articles={secArticles}
            />
          );
        })}
      </div>
    </div>
  );
}
