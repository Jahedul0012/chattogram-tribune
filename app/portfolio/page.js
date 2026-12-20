import Link from 'next/link';
import { getPortfolioProjects, getSettings } from '@/lib/data';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Work Proof & Portfolio | Jahedul Islam Hridoy (জাহিদুল ইসলাম হৃদয়)',
  description:
    'Verified work proof archive, resolved fake page and harassment cases, and web engineering projects by Jahedul Islam Hridoy.',
};

const CAPABILITIES = [
  {
    code: '01',
    title: 'Fake Page & Harassment Resolution',
    desc: 'Structured documentation and official Meta support escalation for impersonation pages and abusive online content.',
  },
  {
    code: '02',
    title: 'Web Platforms & Security',
    desc: 'Next.js, React, MongoDB, Cloudflare WAF, strict CSP headers, and DMCA protection architecture.',
  },
  {
    code: '03',
    title: 'Custom Tools & Digital Media',
    desc: 'Purpose-built utilities such as Auto State Maker, digital storytelling, and 26K+ audience management.',
  },
];

export default async function PortfolioPage() {
  const [settings, projects] = await Promise.all([getSettings(), getPortfolioProjects()]);

  const founderName = settings?.founderName || 'Jahedul Islam Hridoy';
  const founderRole = settings?.founderRole || 'Founder, Chief Editor & Digital Creator';
  const founderAvatar = (settings?.founderAvatar || '').trim();
  const facebookUrl =
    settings?.facebookUrl && settings.facebookUrl !== 'https://facebook.com'
      ? settings.facebookUrl
      : 'https://www.facebook.com/h4idoy';

  return (
    <div className="bg-[#F6F4EF] dark:bg-[#0C0C0E] text-[#111111] dark:text-[#F4F3EF]">
      {/* Asymmetric Editorial Header */}
      <section className="border-b-2 border-zinc-900 dark:border-zinc-700 py-10 sm:py-14">
        <div className="max-w-newspaper mx-auto px-4">
          <p className="font-mono-ed text-[11px] font-bold uppercase tracking-[0.2em] text-[#B91C1C] mb-3">
            ARCHIVE // WORK PROOF &amp; PORTFOLIO
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight leading-tight">
                Verified Work Proof &amp; Projects
              </h1>
              <p
                style={{ fontFamily: "'Noto Serif Bengali', 'Hind Siliguri', serif" }}
                className="text-lg font-bold tracking-normal text-[#B91C1C] mt-1.5"
              >
                জাহিদুল ইসলাম হৃদয় — কেস স্টাডি ও প্রজেক্ট আর্কাইভ
              </p>
              <p className="mt-3 text-sm sm:text-base text-zinc-700 dark:text-zinc-300 max-w-2xl leading-relaxed">
                {founderRole}. Real client resolutions for fake pages and online harassment,
                alongside custom web software and digital publishing work.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="bg-[#111111] dark:bg-[#F4F3EF] text-[#F6F4EF] dark:text-[#111111] hover:bg-[#B91C1C] dark:hover:bg-[#B91C1C] dark:hover:text-white border border-[#111111] dark:border-[#F4F3EF] font-mono-ed text-xs font-bold uppercase tracking-[0.15em] px-5 py-3 transition-colors"
                >
                  Contact / Hire
                </Link>
                <a
                  href={facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono-ed text-xs font-bold uppercase tracking-[0.14em] underline decoration-[#B91C1C] decoration-2 underline-offset-4 hover:text-[#B91C1C]"
                >
                  Facebook (26K+)
                </a>
                <Link
                  href="/about"
                  className="font-mono-ed text-xs font-bold uppercase tracking-[0.14em] text-zinc-600 dark:text-zinc-400 underline underline-offset-4 hover:text-[#111111] dark:hover:text-white"
                >
                  About Me
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <div className="w-36 h-36 sm:w-44 sm:h-44 border-2 border-zinc-900 dark:border-zinc-700 bg-zinc-900 overflow-hidden shadow-[5px_5px_0px_#111111] dark:shadow-[5px_5px_0px_#B91C1C]">
                {founderAvatar ? (
                  <img
                    src={founderAvatar}
                    alt={founderName}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center font-serif text-4xl font-bold text-white">
                    JH
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-newspaper mx-auto px-4 py-12 sm:py-16">
        {/* Case Studies & Work Proof Grid */}
        <section className="mb-16">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-zinc-900 dark:border-zinc-700 pb-3 mb-8">
            <div>
              <p className="font-mono-ed text-[11px] font-bold uppercase tracking-[0.2em] text-[#B91C1C]">
                01 — VERIFIED CASE RECORDS
              </p>
              <h2 className="font-serif text-3xl font-bold mt-1">My Work &amp; Resolved Cases</h2>
            </div>
            <span className="font-mono-ed text-xs uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
              TOTAL RECORDS: {projects.length}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((proj, idx) => {
              const tags = String(proj.techStack || '')
                .split(',')
                .map((t) => t.trim())
                .filter(Boolean);

              return (
                <article
                  key={proj._id}
                  className="ed-card border border-zinc-900 dark:border-zinc-700 bg-white dark:bg-[#141417] flex flex-col"
                >
                  <div className="px-4 py-2.5 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between font-mono-ed text-[10px] font-bold uppercase tracking-widest">
                    <span className="text-[#B91C1C]">RECORD 0{idx + 1}</span>
                    <span className="text-zinc-600 dark:text-zinc-400">
                      {proj.category || 'Work Proof'}
                    </span>
                  </div>

                  {proj.screenshotUrl && (
                    <div className="aspect-[16/10] bg-zinc-950 overflow-hidden border-b border-zinc-900 dark:border-zinc-700">
                      <img
                        src={proj.screenshotUrl}
                        alt={proj.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  <div className="p-5 flex-1 flex flex-col">
                    <h3 className="font-serif text-xl font-bold leading-snug mb-2">
                      {proj.title}
                    </h3>
                    <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed flex-1">
                      {proj.description}
                    </p>

                    {tags.length > 0 && (
                      <p className="mt-4 pt-3 border-t border-zinc-200 dark:border-zinc-800 font-mono-ed text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                        {tags.join('  /  ')}
                      </p>
                    )}

                    {(proj.liveUrl || proj.githubUrl) && (
                      <div className="mt-3 flex flex-wrap items-center gap-4 font-mono-ed text-xs uppercase tracking-wider">
                        {proj.liveUrl && (
                          <a
                            href={proj.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-bold text-[#B91C1C] underline underline-offset-4"
                          >
                            Live Link
                          </a>
                        )}
                        {proj.githubUrl && (
                          <a
                            href={proj.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-bold text-zinc-800 dark:text-zinc-200 underline underline-offset-4 hover:text-[#B91C1C]"
                          >
                            Source
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Capabilities Ledger */}
        <section>
          <div className="border-b border-zinc-900 dark:border-zinc-700 pb-3 mb-8">
            <p className="font-mono-ed text-[11px] font-bold uppercase tracking-[0.2em] text-[#B91C1C]">
              02 — CAPABILITIES
            </p>
            <h2 className="font-serif text-3xl font-bold mt-1">Core Technical Areas</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CAPABILITIES.map((cap) => (
              <div
                key={cap.code}
                className="border border-zinc-900 dark:border-zinc-700 bg-white dark:bg-[#141417] p-6"
              >
                <p className="font-mono-ed text-xs font-bold text-[#B91C1C] mb-2">
                  AREA // {cap.code}
                </p>
                <h3 className="font-serif text-xl font-bold mb-2">{cap.title}</h3>
                <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  {cap.desc}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
