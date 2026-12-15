import Link from 'next/link';
import { ArrowRight, BadgeCheck } from 'lucide-react';

export default function FounderSpotlight({ settings = {} }) {
  const founderName = settings?.founderName || 'Jahedul Islam Hridoy';
  const founderRole = settings?.founderRole || 'Founder, Chief Editor & Digital Creator';
  const founderAvatar = (settings?.founderAvatar || '').trim();
  const facebookUrl =
    settings?.facebookUrl && settings.facebookUrl !== 'https://facebook.com'
      ? settings.facebookUrl
      : 'https://www.facebook.com/h4idoy';

  const firstParagraph = String(settings?.founderBio || '')
    .split(/\n\s*\n/)[0]
    ?.trim();

  const shortBio =
    firstParagraph && firstParagraph.length > 210
      ? `${firstParagraph.slice(0, 207).trim()}...`
      : firstParagraph ||
        'Digital Creator, Independent Publisher, and CSE Undergraduate — sharing original updates, digital storytelling, and verified reports.';

  return (
    <section
      aria-label="Official Profile"
      className="my-7 jannah-card overflow-hidden border border-slate-200 dark:border-slate-800 bg-gradient-to-r from-[#0B0F19] via-[#111827] to-[#0F172A] text-white"
    >
      <div className="px-5 py-5 sm:px-7 sm:py-6 flex flex-col md:flex-row items-center gap-5">
        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-2 border-[var(--accent)] bg-slate-900 overflow-hidden shrink-0 shadow-lg flex items-center justify-center">
          {founderAvatar ? (
            <img
              src={founderAvatar}
              alt={founderName}
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="font-serif font-black text-2xl text-white">JH</span>
          )}
        </div>

        <div className="flex-1 text-center md:text-left min-w-0">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[var(--accent)] mb-1">
            <BadgeCheck className="w-3.5 h-3.5" />
            <span>{founderRole}</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
            {founderName}{' '}
            <span
              style={{ fontFamily: "'Noto Serif Bengali', 'Hind Siliguri', serif" }}
              className="text-lg sm:text-xl font-bold tracking-normal text-slate-200"
            >
              (জাহিদুল ইসলাম হৃদয়)
            </span>
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
            {shortBio}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5 shrink-0">
          <a
            href={facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#1877F2] hover:bg-[#166FE5] text-white text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded transition-colors shadow-sm"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.6c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.4H7.5v3.2h2.7V22h3.3z" />
            </svg>
            <span>Follow on Facebook</span>
          </a>
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-1.5 bg-[var(--accent)] hover:bg-[var(--accent-dark)] text-white text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded transition-colors shadow-sm"
          >
            <span>Portfolio</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/about"
            className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded transition-colors"
          >
            <span>About Me</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
