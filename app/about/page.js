import Link from 'next/link';
import { Award, ChevronRight, Globe, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { getSettings } from '@/lib/data';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'About Jahedul Islam Hridoy (জাহিদুল ইসলাম হৃদয়)',
  description:
    'Official profile of Jahedul Islam Hridoy (জাহিদুল ইসলাম হৃদয়) — Founder, Chief Editor & Digital Creator.',
};

export default async function AboutPage() {
  const settings = await getSettings();
  const founderName = settings.founderName || 'Jahedul Islam Hridoy';
  const founderRole = settings.founderRole || 'Founder & Chief Editor';
  const founderLocation = (settings.founderLocation || '').trim();
  const founderAvatar = (settings.founderAvatar || '').trim();
  const founderBio =
    settings.founderBio ||
    'Jahedul Islam Hridoy is the Founder and Chief Editor of Jahedul Islam Hridoy Tribune, an independent digital news portal dedicated to accurate, timely, and public-interest journalism from Chattogram, Bangladesh and beyond.';

  const initials = founderName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-5"
      >
        <Link href="/" className="hover:text-[var(--accent)] font-medium">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <span className="text-slate-900 dark:text-slate-100 font-semibold">About Me</span>
      </nav>

      {/* Founder / About Me Profile Card */}
      <section className="jannah-card overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] mb-10">
        {/* Top Accent Banner */}
        <div className="h-32 sm:h-40 bg-gradient-to-r from-[#0B0F19] via-[#1E293B] to-[#0B0F19] relative">
          <div
            className="absolute inset-x-0 bottom-0 h-1"
            style={{ backgroundColor: 'var(--accent)' }}
          />
          <div className="absolute top-4 right-5 hidden sm:inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-sm border border-white/15 text-white text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
            <ShieldCheck className="w-3.5 h-3.5 text-[var(--accent)]" />
            <span>Official Publisher Profile</span>
          </div>
        </div>

        <div className="px-6 sm:px-10 pb-8">
          <div className="flex flex-col sm:flex-row sm:items-start gap-5 mb-6">
            {/* Profile Avatar */}
            <div className="-mt-16 sm:-mt-20 relative z-10 w-32 h-32 sm:w-40 sm:h-40 rounded-full border-4 border-white dark:border-[#111827] bg-slate-900 shadow-lg overflow-hidden shrink-0 flex items-center justify-center">
              {founderAvatar ? (
                <img
                  src={founderAvatar}
                  alt={founderName}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="font-serif font-black text-4xl sm:text-5xl text-white tracking-tight">
                  {initials || 'JH'}
                </span>
              )}
            </div>

            <div className="pt-1 sm:pt-4 flex-1 min-w-0">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[var(--accent)] mb-1">
                <Award className="w-3.5 h-3.5" />
                <span>{founderRole}</span>
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                {founderName}
              </h1>
              <p
                style={{ fontFamily: "'Noto Serif Bengali', 'Hind Siliguri', serif" }}
                className="text-lg sm:text-xl font-bold tracking-normal text-slate-700 dark:text-slate-200 mt-1"
              >
                জাহিদুল ইসলাম হৃদয়
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                {founderLocation && (
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[var(--accent)]" />
                    <span>{founderLocation}</span>
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5">
                  <Globe className="w-4 h-4 text-[var(--accent)]" />
                  <span>{settings.domain || 'jahedulislamhridoy.com'}</span>
                </span>
              </div>
            </div>
          </div>

          {/* Bio */}
          <div className="border-t border-slate-200 dark:border-slate-800 pt-6">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-3">
              About Me
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-slate-800 dark:text-slate-200 whitespace-pre-line">
              {founderBio}
            </p>

            {/* Social & Contact Buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 bg-slate-900 dark:bg-slate-800 hover:bg-[var(--accent)] text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded transition-colors"
              >
                <span>View Portfolio</span>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-[var(--accent)] hover:bg-[var(--accent-dark)] text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Contact Me</span>
              </Link>

              {settings.facebookUrl && settings.facebookUrl !== 'https://facebook.com' && (
                <a
                  href={settings.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-slate-300 dark:border-slate-700 hover:border-[var(--accent)] text-slate-800 dark:text-slate-200 hover:text-[var(--accent)] text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded transition-colors"
                >
                  Facebook
                </a>
              )}
              {settings.twitterUrl && settings.twitterUrl !== 'https://x.com' && (
                <a
                  href={settings.twitterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-slate-300 dark:border-slate-700 hover:border-[var(--accent)] text-slate-800 dark:text-slate-200 hover:text-[var(--accent)] text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded transition-colors"
                >
                  X / Twitter
                </a>
              )}
              {settings.youtubeUrl && settings.youtubeUrl !== 'https://youtube.com' && (
                <a
                  href={settings.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-slate-300 dark:border-slate-700 hover:border-[var(--accent)] text-slate-800 dark:text-slate-200 hover:text-[var(--accent)] text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded transition-colors"
                >
                  YouTube
                </a>
              )}
              {settings.instagramUrl && settings.instagramUrl !== 'https://instagram.com' && (
                <a
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-slate-300 dark:border-slate-700 hover:border-[var(--accent)] text-slate-800 dark:text-slate-200 hover:text-[var(--accent)] text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded transition-colors"
                >
                  Instagram
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* About the Publication */}
      <section className="mb-8">
        <div className="flex items-center gap-2.5 border-b-2 border-slate-900 dark:border-slate-700 pb-2 mb-5">
          <span className="w-2.5 h-6 bg-[var(--accent)] inline-block" aria-hidden="true" />
          <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            About {settings.siteName || 'Jahedul Islam Hridoy Tribune'}
          </h2>
        </div>

        <div className="space-y-4 text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
          <p>
            <strong>{settings.siteName || 'Jahedul Islam Hridoy Tribune'}</strong> ({settings.domain}) is
            an independent English-language news portal dedicated to rigorous, fair, and timely
            journalism from Chattogram—Bangladesh&apos;s commercial capital and primary maritime
            gateway—as well as the eleven districts of Chattogram Division, national affairs, and
            international developments.
          </p>
          <p>
            From container movements at Chattogram Port and the Bay Terminal to climate resilience
            along Cox&apos;s Bazar and Saint Martin&apos;s Island, from hillside agriculture in Bandarban and
            Rangamati to campus innovation at the University of Chittagong and CUET, our newsroom
            reports on the people, policies, and ideas shaping southeastern Bangladesh.
          </p>
        </div>
      </section>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 border-t border-slate-200 dark:border-slate-800 pt-6">
        <div className="jannah-card border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-5">
          <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white mb-2">
            Newsroom &amp; Desk
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300">{settings.editorName}</p>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{settings.address}</p>
        </div>
        <div className="jannah-card border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-5">
          <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white mb-2">
            Get in Touch
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 inline-flex items-center gap-2">
            <Mail className="w-4 h-4 text-[var(--accent)]" />
            <span>{settings.email}</span>
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 flex items-center gap-2">
            <Phone className="w-4 h-4 text-[var(--accent)]" />
            <span>{settings.phone}</span>
          </p>
          <Link
            href="/dmca"
            className="inline-block mt-3 text-xs font-bold uppercase tracking-wider text-[var(--accent)] hover:underline"
          >
            Copyright &amp; DMCA Policy &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}
