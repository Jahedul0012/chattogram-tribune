import { getArticles, getPortfolioProjects, getSettings } from '@/lib/data';
import ProbflyHome from '@/components/ProbflyHome';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const [latestArticles, settings, projects] = await Promise.all([
    getArticles({ sort: 'latest', limit: 6 }),
    getSettings(),
    getPortfolioProjects(),
  ]);

  return (
    <ProbflyHome
      settings={settings}
      latestArticles={latestArticles}
      projects={projects}
    />
  );
}
