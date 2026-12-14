import { getArticles, getCategories, getSettings } from '@/lib/data';
import { resolveThemeConfig } from '@/lib/themes';
import LatestTicker from '@/components/LatestTicker';
import HeroSection from '@/components/HeroSection';
import AreaNewsWidget from '@/components/AreaNewsWidget';
import FounderSpotlight from '@/components/FounderSpotlight';
import SectionBlock from '@/components/SectionBlock';

export const dynamic = 'force-dynamic';

const HOMEPAGE_SECTIONS = [
  { title: 'Chattogram', slug: 'chattogram', variant: 'classic' },
  { title: 'Business', slug: 'business', variant: 'grid3' },
  { title: 'Port & Trade', slug: 'port-and-trade', variant: 'classic' },
  { title: 'Bangladesh', slug: 'bangladesh', variant: 'grid3' },
  { title: 'Opinion', slug: 'opinion', variant: 'dark-showcase' },
  { title: 'Sports', slug: 'sports', variant: 'grid3' },
  { title: 'Coast & Hills', slug: 'coast-and-hills', variant: 'classic' },
  { title: 'Education', slug: 'education', variant: 'grid3' },
  { title: 'World', slug: 'world', variant: 'classic' },
  { title: 'Showtime', slug: 'showtime', variant: 'grid3' },
];

function getSectionArticles(allArticles, slug, count = 5) {
  const exact = allArticles.filter((a) => a.category === slug);
  if (exact.length === 0) return [];
  if (exact.length >= count) return exact.slice(0, count);
  const used = new Set(exact.map((a) => a._id));
  const filler = allArticles.filter((a) => !used.has(a._id)).slice(0, count - exact.length);
  return [...exact, ...filler];
}

export default async function HomePage() {
  const [latestArticles, popularArticles, categories, settings] = await Promise.all([
    getArticles({ sort: 'latest' }),
    getArticles({ sort: 'popular' }),
    getCategories(),
    getSettings(),
  ]);

  const theme = resolveThemeConfig(settings);
  const hasSampleStories = latestArticles.some((a) => a.isSample);
  const missedItArticles = [...popularArticles].reverse().slice(0, 5);

  return (
    <div>
      {theme.showTicker && <LatestTicker articles={latestArticles} />}

      <div className="max-w-newspaper mx-auto px-4 pt-5 pb-8">
        {theme.showSampleBadge && hasSampleStories && (
          <div className="mb-4 flex items-center justify-between gap-2 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs text-slate-600 dark:text-slate-300 rounded-sm">
            <span className="font-medium">
              <span className="inline-block w-2 h-2 rounded-full bg-[var(--accent)] mr-2 align-middle" />
              Design preview &middot; Sample stories
            </span>
          </div>
        )}

        <HeroSection
          heroStyle={theme.heroStyle}
          latestArticles={latestArticles}
          popularArticles={popularArticles}
          categories={categories}
          showPortWidget={theme.showPortWidget}
        />

        <FounderSpotlight settings={settings} />

        <AreaNewsWidget />

        {HOMEPAGE_SECTIONS.map((sec) => {
          const secArticles = getSectionArticles(latestArticles, sec.slug, sec.variant === 'grid3' ? 3 : 5);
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

        <SectionBlock
          title="In Case You Missed It"
          slug="chattogram"
          moreHref="/search"
          variant="dark-showcase"
          articles={missedItArticles}
        />
      </div>
    </div>
  );
}
