import { getArticles, getPortfolioProjects, getSettings } from '@/lib/data';
import ProbflyHome from '@/components/ProbflyHome';

export const revalidate = 60;

export const metadata = {
  alternates: {
    canonical: '/',
  },
};

export default async function HomePage() {
  const [latestArticles, settings, projects] = await Promise.all([
    getArticles({ sort: 'latest', limit: 6, summaryOnly: true }),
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
