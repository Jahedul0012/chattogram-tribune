import Link from 'next/link';
import {
  ArrowRight,
  Award,
  ChevronRight,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { getSettings } from '@/lib/data';

export const revalidate = 60;

export const metadata = {
  title: 'About Jahedul Islam Hridoy (জাহিদুল ইসলাম হৃদয়)',
  description:
    'Official profile of Jahedul Islam Hridoy (জাহিদুল ইসলাম হৃদয়) — Founder, Chief Editor & Digital Creator.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    url: 'https://jahedulislamhridoy.com/about',
  },
};

export default async function AboutPage() {
  const settings = await getSettings();
  const founderName = settings.founderName || 'Jahedul Islam Hridoy';
  const founderRole = settings.founderRole || 'Founder & Chief Editor';
  const founderLocation = (settings.founderLocation || '').trim();
  const founderAvatar = (settings.founderAvatar || '').trim();
  const founderBio =
    settings.founderBio ||
    'Jahedul Islam Hridoy is the Founder and Chief Editor of jahedulislamhridoy.com, a Digital Creator, and a CSE student.';

  const initials = founderName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');

  return (
    <div style={{ fontFamily: "'DM Sans', 'Hind Siliguri', system-ui, sans-serif" }}>
      <section className="pf-dot-grid border-b border-slate-200/80 dark:border-slate-800 py-10 sm:py-16">
        <div className="max-w-5xl mx-auto px-4">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-6"
          >
            <Link href="/" className="hover:text-[#0055FF] font-semibold">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-slate-900 dark:text-slate-100 font-bold">About Me</span>
          </nav>

          {/* Modern Probfly-Style Profile Card */}
          <div className="rounded-[2rem] overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] shadow-xl">
            <div className="h-32 sm:h-40 bg-gradient-to-r from-[#000422] via-[#0B1B59] to-[#000422] relative">
              <div className="absolute inset-x-0 bottom-0 h-1 bg-[#0055FF]" />
              <div className="absolute top-4 right-5 hidden sm:inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-md border border-white/15 text-white text-[11px] font-extrabold uppercase tracking-widest px-3.5 py-1.5 rounded-full">
                <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                <span>Official Verified Profile</span>
              </div>
            </div>

            <div className="px-6 sm:px-10 pb-8">
              <div className="flex flex-col sm:flex-row sm:items-start gap-6 mb-6">
                <div className="-mt-16 sm:-mt-20 relative z-10 pf-float-slow shrink-0">
                  <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-3xl border-4 border-white dark:border-[#111827] bg-slate-900 shadow-2xl overflow-hidden flex items-center justify-center">
                    {founderAvatar ? (
                      <img
                        src={founderAvatar}
                        alt={founderName}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="font-black text-4xl sm:text-5xl text-white">
                        {initials || 'JH'}
                      </span>
                    )}
                  </div>
                </div>

                <div className="pt-1 sm:pt-4 flex-1 min-w-0">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-widest text-[#0055FF] mb-1">
                    <Award className="w-3.5 h-3.5" />
                    <span>{founderRole}</span>
                  </div>
                  <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                    {founderName}
                  </h1>
                  <p
                    style={{ fontFamily: "'Noto Serif Bengali', 'Hind Siliguri', serif" }}
                    className="text-lg sm:text-xl font-bold tracking-normal text-slate-700 dark:text-slate-200 mt-1"
                  >
                    জাহিদুল ইসলাম হৃদয়
                  </p>
                  <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                    {founderLocation && (
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-[#0055FF]" />
                        <span>{founderLocation}</span>
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1.5">
                      <Globe className="w-4 h-4 text-[#0055FF]" />
                      <span>{settings.domain || 'jahedulislamhridoy.com'}</span>
                    </span>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-200 dark:border-slate-800 pt-6">
                <h2 className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#0055FF] mb-3">
                  About Me
                </h2>
                <p className="text-base sm:text-lg leading-relaxed text-slate-800 dark:text-slate-200 whitespace-pre-line">
                  {founderBio}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    href="/portfolio"
                    className="inline-flex items-center gap-2 rounded-full bg-[#0055FF] hover:bg-[#0044CC] text-white text-xs font-extrabold uppercase tracking-wider px-5 py-3 shadow-md shadow-blue-600/20 transition-all"
                  >
                    <span>View Work Proof &amp; Portfolio</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full bg-slate-900 dark:bg-slate-800 hover:bg-[#0055FF] text-white text-xs font-extrabold uppercase tracking-wider px-5 py-3 transition-all"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Contact Me</span>
                  </Link>
                  {settings.facebookUrl && settings.facebookUrl !== 'https://facebook.com' && (
                    <a
                      href={settings.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 dark:border-slate-700 hover:border-[#0055FF] text-slate-800 dark:text-slate-200 hover:text-[#0055FF] text-xs font-extrabold uppercase tracking-wider px-4 py-3 transition-colors"
                    >
                      <span>Facebook</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="pf-card-lift rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6">
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mb-2">
              Official Desk
            </h3>
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
              {settings.editorName}
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{settings.address}</p>
          </div>
          <div className="pf-card-lift rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6">
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mb-2">
              Direct Contact
            </h3>
            <p className="text-sm text-slate-700 dark:text-slate-300 inline-flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#0055FF]" />
              <span>{settings.email}</span>
            </p>
            {settings.phone && !String(settings.phone).includes('0000000') && (
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5 flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#0055FF]" />
                <span>{settings.phone}</span>
              </p>
            )}
            <Link
              href="/dmca"
              className="inline-block mt-3 text-xs font-extrabold uppercase tracking-wider text-[#0055FF] hover:underline"
            >
              Copyright &amp; DMCA Policy &rarr;
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
