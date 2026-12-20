import Link from 'next/link';
import {
  ArrowRight,
  BadgeCheck,
  Briefcase,
  ChevronRight,
  Code2,
  ExternalLink,
  FolderGit2,
  Globe,
  Layers,
  Mail,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { getPortfolioProjects, getSettings } from '@/lib/data';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Portfolio & Work Proof | Jahedul Islam Hridoy (জাহিদুল ইসলাম হৃদয়)',
  description:
    'Official portfolio & verified work proof of Jahedul Islam Hridoy (জাহিদুল ইসলাম হৃদয়) — Fake Page Removals, Harassment Cases Resolved, Web Platforms & Tools.',
};

const SKILLS = [
  {
    icon: ShieldCheck,
    title: 'Fake Page & Harassment Resolution',
    desc: 'Filing verified evidence through official Meta & platform support channels to resolve impersonation and online harassment.',
    bg: 'bg-[#DCEBFF] dark:bg-slate-900',
  },
  {
    icon: Code2,
    title: 'Web & Cloud Engineering',
    desc: 'Next.js, React, Node.js, MongoDB, Tailwind CSS, Cloudflare WAF & Railway cloud deployments.',
    bg: 'bg-[#D9F8E5] dark:bg-slate-900',
  },
  {
    icon: Layers,
    title: 'Custom Tools & Digital Creation',
    desc: 'Building custom utilities like Auto State Maker, digital storytelling, and 26K+ community growth.',
    bg: 'bg-[#EDE9FE] dark:bg-slate-900',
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
    <div style={{ fontFamily: "'Manrope', 'Inter', 'Hind Siliguri', system-ui, sans-serif" }}>
      {/* Probfly Dot-Grid Hero */}
      <section className="pf-dot-grid border-b border-slate-200/80 dark:border-slate-800 py-10 sm:py-16">
        <div className="max-w-newspaper mx-auto px-4">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-6"
          >
            <Link href="/" className="hover:text-[#0055FF] font-semibold">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-slate-900 dark:text-slate-100 font-bold">
              Portfolio &amp; Work Proof
            </span>
          </nav>

          <div className="rounded-[2rem] bg-[#000422] text-white p-6 sm:p-10 shadow-2xl border border-blue-900/40 flex flex-col md:flex-row items-center md:items-start gap-7">
            <div className="relative pf-float-slow shrink-0">
              <div
                aria-hidden="true"
                className="pf-aura absolute -inset-3 rounded-3xl bg-[#0055FF]/35 blur-xl pointer-events-none"
              />
              <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-2xl border-2 border-[#0055FF] bg-slate-900 overflow-hidden shadow-xl flex items-center justify-center">
                {founderAvatar ? (
                  <img
                    src={founderAvatar}
                    alt={founderName}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="font-black text-4xl text-white">JH</span>
                )}
              </div>
            </div>

            <div className="flex-1 text-center md:text-left min-w-0">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/15 border border-blue-400/30 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-widest text-blue-300 mb-3">
                <Briefcase className="w-3.5 h-3.5" />
                <span>Verified Work Proof &amp; Projects</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
                {founderName}
              </h1>
              <p
                style={{ fontFamily: "'Noto Serif Bengali', 'Hind Siliguri', serif" }}
                className="text-lg sm:text-xl font-bold tracking-normal text-blue-300 mt-1"
              >
                জাহিদুল ইসলাম হৃদয়
              </p>
              <p className="mt-2.5 text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
                {founderRole} &middot; Real client resolutions, fake page removals, harassment cases
                solved, and custom web platforms.
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center md:justify-start gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0055FF] hover:bg-[#0044CC] text-white text-xs font-extrabold uppercase tracking-wider px-5 py-3 transition-all"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Hire / Contact</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <a
                  href={facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-extrabold uppercase tracking-wider px-5 py-3 transition-all"
                >
                  <span>Facebook (26K+)</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 text-slate-200 text-xs font-bold uppercase tracking-wider px-4 py-3 transition-all"
                >
                  <span>About Me</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-newspaper mx-auto px-4 py-12 sm:py-16">
        {/* Work Proof & Projects Grid */}
        <section className="mb-16">
          <div className="flex flex-wrap items-end justify-between gap-3 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400 mb-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Verified Proof &amp; Case Studies</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                My Work &amp; Resolved Cases
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 dark:bg-slate-800 px-4 py-1.5 text-xs font-bold text-slate-700 dark:text-slate-300">
              <Sparkles className="w-3.5 h-3.5 text-[#0055FF]" />
              <span>{projects.length} Published Items</span>
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((proj) => {
              const tags = String(proj.techStack || '')
                .split(',')
                .map((t) => t.trim())
                .filter(Boolean);

              return (
                <article
                  key={proj._id}
                  className="pf-card-lift rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] flex flex-col"
                >
                  <div className="relative w-full aspect-[16/10] bg-slate-900 overflow-hidden border-b border-slate-200 dark:border-slate-800">
                    {proj.screenshotUrl ? (
                      <img
                        src={proj.screenshotUrl}
                        alt={proj.title}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 bg-gradient-to-br from-slate-900 to-slate-800 p-4 text-center">
                        <FolderGit2 className="w-10 h-10 text-[#0055FF] mb-2 opacity-80" />
                        <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                          {proj.category || 'Project'}
                        </span>
                      </div>
                    )}
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-emerald-600/95 text-white text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 shadow">
                      <BadgeCheck className="w-3 h-3" />
                      <span>{proj.category || 'Work Proof'}</span>
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col">
                    <h3 className="text-lg font-extrabold text-slate-900 dark:text-white leading-snug mb-2">
                      {proj.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed flex-1">
                      {proj.description}
                    </p>

                    {tags.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[11px] font-bold rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2.5 py-0.5"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {(proj.liveUrl || proj.githubUrl) && (
                      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-3">
                        {proj.liveUrl && (
                          <a
                            href={proj.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0055FF] hover:underline"
                          >
                            <Globe className="w-3.5 h-3.5" />
                            <span>Live Demo</span>
                          </a>
                        )}
                        {proj.githubUrl && (
                          <a
                            href={proj.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 hover:text-[#0055FF]"
                          >
                            <Code2 className="w-3.5 h-3.5" />
                            <span>Source</span>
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

        {/* Core Skills Bento */}
        <section>
          <div className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#0055FF] mb-2">
            <span className="w-2 h-2 rounded-full bg-[#0055FF]" />
            <span>Capabilities</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6">
            Core Focus Areas
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {SKILLS.map((skill) => {
              const Icon = skill.icon;
              return (
                <div
                  key={skill.title}
                  className={`pf-card-lift rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 ${skill.bg}`}
                >
                  <div className="w-11 h-11 rounded-2xl bg-white dark:bg-slate-800 text-[#0055FF] shadow-sm flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mb-2">
                    {skill.title}
                  </h3>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {skill.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
