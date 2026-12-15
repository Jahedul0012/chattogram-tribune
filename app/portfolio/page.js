import Link from 'next/link';
import {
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
  title: 'Portfolio — Projects & Tools | Jahedul Islam Hridoy (জাহিদুল ইসলাম হৃদয়)',
  description:
    'Official portfolio of Jahedul Islam Hridoy (জাহিদুল ইসলাম হৃদয়) — Web Platforms, Automation Tools, Digital Media, and Software Projects.',
};

const SKILLS = [
  {
    icon: Code2,
    title: 'Web & Cloud Platforms',
    desc: 'Next.js, React, Node.js, MongoDB, Tailwind CSS, Cloudflare & Railway deployments.',
  },
  {
    icon: Layers,
    title: 'Custom Tools & Automation',
    desc: 'Building practical productivity tools, Auto State Maker, and web-based utilities.',
  },
  {
    icon: ShieldCheck,
    title: 'Digital Security & Media',
    desc: 'Official social media account recovery guidance, brand protection & digital creation.',
  },
];

const STARTER_PROJECTS = [
  {
    _id: 'starter-1',
    title: 'Jahedul Islam Hridoy — Official Portal',
    category: 'Web Platform',
    description:
      'Full-stack Next.js & MongoDB personal brand and independent news portal with custom Admin Studio, watermark engine, video streaming, and DMCA protection.',
    screenshotUrl: '',
    liveUrl: 'https://jahedulislamhridoy.com',
    githubUrl: 'https://github.com/Jahedul0012/chattogram-tribune',
    techStack: 'Next.js, MongoDB, Tailwind CSS, Cloudflare',
  },
  {
    _id: 'starter-2',
    title: 'Auto State Maker',
    category: 'Automation Tool',
    description:
      'Custom workflow and state-generation utility designed to streamline repetitive digital tasks with clean output.',
    screenshotUrl: '',
    liveUrl: '',
    githubUrl: '',
    techStack: 'JavaScript, Web Utility',
  },
];

export default async function PortfolioPage() {
  const [settings, dbProjects] = await Promise.all([getSettings(), getPortfolioProjects()]);

  const founderName = settings?.founderName || 'Jahedul Islam Hridoy';
  const founderRole = settings?.founderRole || 'Founder, Chief Editor & Digital Creator';
  const founderAvatar = (settings?.founderAvatar || '').trim();
  const facebookUrl =
    settings?.facebookUrl && settings.facebookUrl !== 'https://facebook.com'
      ? settings.facebookUrl
      : 'https://www.facebook.com/h4idoy';

  const projects = dbProjects.length > 0 ? dbProjects : STARTER_PROJECTS;

  return (
    <div className="max-w-newspaper mx-auto px-4 py-8">
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-5"
      >
        <Link href="/" className="hover:text-[var(--accent)] font-medium">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <span className="text-slate-900 dark:text-slate-100 font-semibold">Portfolio</span>
      </nav>

      {/* Portfolio Hero */}
      <section className="jannah-card overflow-hidden border border-slate-200 dark:border-slate-800 bg-gradient-to-br from-[#0B0F19] via-[#111827] to-[#0F172A] text-white p-6 sm:p-10 mb-10">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
          <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-2xl border-2 border-[var(--accent)] bg-slate-900 overflow-hidden shrink-0 shadow-xl flex items-center justify-center">
            {founderAvatar ? (
              <img
                src={founderAvatar}
                alt={founderName}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="font-serif font-black text-4xl text-white">JH</span>
            )}
          </div>

          <div className="flex-1 text-center md:text-left min-w-0">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[var(--accent)] mb-1.5">
              <Briefcase className="w-3.5 h-3.5" />
              <span>Developer &amp; Creator Portfolio</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
              {founderName}
            </h1>
            <p
              style={{ fontFamily: "'Noto Serif Bengali', 'Hind Siliguri', serif" }}
              className="text-lg sm:text-xl font-bold tracking-normal text-slate-200 mt-1"
            >
              জাহিদুল ইসলাম হৃদয়
            </p>
            <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
              {founderRole} &middot; CSE Undergraduate at BGC Trust University Bangladesh. Building
              modern web platforms, custom tools, and digital media experiences.
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-center md:justify-start gap-3">
              <a
                href={facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#1877F2] hover:bg-[#166FE5] text-white text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded transition-colors"
              >
                <span>Follow on Facebook</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-[var(--accent)] hover:bg-[var(--accent-dark)] text-white text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Hire / Contact</span>
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded transition-colors"
              >
                <span>About Me</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Core Skills */}
      <section className="mb-10">
        <div className="flex items-center gap-2.5 border-b-2 border-slate-900 dark:border-slate-700 pb-2 mb-5">
          <span className="w-2.5 h-6 bg-[var(--accent)] inline-block" aria-hidden="true" />
          <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            What I Build &amp; Do
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {SKILLS.map((skill) => {
            const Icon = skill.icon;
            return (
              <div
                key={skill.title}
                className="jannah-card border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-5"
              >
                <div className="w-10 h-10 rounded-lg bg-[var(--accent)]/10 text-[var(--accent)] flex items-center justify-center mb-3">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white mb-1.5">
                  {skill.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {skill.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Projects & Tools Showcase */}
      <section className="mb-10">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-slate-900 dark:border-slate-700 pb-2 mb-6">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-6 bg-[var(--accent)] inline-block" aria-hidden="true" />
            <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Projects &amp; Tools Showcase
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
            <Sparkles className="w-3.5 h-3.5 text-[var(--accent)]" />
            <span>{projects.length} Featured Works</span>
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
                className="jannah-card overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] flex flex-col"
              >
                {/* Screenshot */}
                <div className="relative w-full aspect-[16/10] bg-slate-900 overflow-hidden border-b border-slate-200 dark:border-slate-800">
                  {proj.screenshotUrl ? (
                    <img
                      src={proj.screenshotUrl}
                      alt={proj.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 bg-gradient-to-br from-slate-900 to-slate-800 p-4 text-center">
                      <FolderGit2 className="w-10 h-10 text-[var(--accent)] mb-2 opacity-80" />
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                        {proj.category || 'Project'}
                      </span>
                    </div>
                  )}
                  <span className="absolute top-3 left-3 bg-[var(--accent)] text-white text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-sm shadow">
                    {proj.category || 'Tool'}
                  </span>
                </div>

                {/* Details */}
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white leading-snug mb-2">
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
                          className="text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded"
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
                          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--accent)] hover:underline"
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
                          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 hover:text-[var(--accent)]"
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
    </div>
  );
        }
