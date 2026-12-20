import Link from 'next/link';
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
    'Jahedul Islam Hridoy is the Founder and Chief Editor of jahedulislamhridoy.com, a Digital Creator, and a CSE undergraduate.';

  return (
    <div className="bg-[#F6F4EF] dark:bg-[#0C0C0E] text-[#111111] dark:text-[#F4F3EF]">
      <div className="max-w-5xl mx-auto px-4 py-10 sm:py-14">
        <p className="font-mono-ed text-[11px] font-bold uppercase tracking-[0.2em] text-[#B91C1C] border-b border-zinc-900 dark:border-zinc-700 pb-3 mb-8">
          PROFILE // OFFICIAL BIOGRAPHY
        </p>

        {/* Asymmetric Editorial Bio Header */}
        <section className="border-2 border-zinc-900 dark:border-zinc-700 bg-white dark:bg-[#141417] p-6 sm:p-10 mb-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start pb-8 border-b border-zinc-300 dark:border-zinc-800">
            <div className="md:col-span-4">
              <div className="aspect-square w-full max-w-[240px] border-2 border-zinc-900 dark:border-zinc-700 bg-zinc-900 overflow-hidden shadow-[5px_5px_0px_#111111] dark:shadow-[5px_5px_0px_#B91C1C]">
                {founderAvatar ? (
                  <img
                    src={founderAvatar}
                    alt={founderName}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center font-serif text-5xl font-bold text-white">
                    JH
                  </div>
                )}
              </div>
            </div>

            <div className="md:col-span-8">
              <p className="font-mono-ed text-[11px] font-bold uppercase tracking-[0.16em] text-[#B91C1C]">
                {founderRole}
              </p>
              <h1 className="mt-1 font-serif text-3xl sm:text-5xl font-bold tracking-tight">
                {founderName}
              </h1>
              <p
                style={{ fontFamily: "'Noto Serif Bengali', 'Hind Siliguri', serif" }}
                className="text-xl font-bold tracking-normal text-zinc-700 dark:text-zinc-300 mt-1"
              >
                জাহিদুল ইসলাম হৃদয়
              </p>

              <p className="mt-4 font-mono-ed text-xs uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                {settings.domain || 'jahedulislamhridoy.com'}
                {founderLocation ? `  /  ${founderLocation}` : ''}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Link
                  href="/portfolio"
                  className="bg-[#111111] dark:bg-[#F4F3EF] text-[#F6F4EF] dark:text-[#111111] hover:bg-[#B91C1C] dark:hover:bg-[#B91C1C] dark:hover:text-white border border-[#111111] dark:border-[#F4F3EF] font-mono-ed text-xs font-bold uppercase tracking-[0.15em] px-5 py-3 transition-colors"
                >
                  Work Proof &amp; Portfolio
                </Link>
                <Link
                  href="/contact"
                  className="border border-zinc-900 dark:border-zinc-500 hover:bg-zinc-900 hover:text-white dark:hover:bg-white dark:hover:text-zinc-900 font-mono-ed text-xs font-bold uppercase tracking-[0.15em] px-5 py-3 transition-colors"
                >
                  Contact Desk
                </Link>
                {settings.facebookUrl && settings.facebookUrl !== 'https://facebook.com' && (
                  <a
                    href={settings.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono-ed text-xs font-bold uppercase tracking-[0.14em] text-[#B91C1C] underline underline-offset-4"
                  >
                    Official Facebook
                  </a>
                )}
              </div>
            </div>
          </div>

          <div className="pt-8">
            <p className="font-mono-ed text-[11px] font-bold uppercase tracking-[0.2em] text-zinc-500 mb-3">
              01 — BACKGROUND &amp; FOCUS
            </p>
            <p className="text-base sm:text-lg leading-relaxed text-zinc-800 dark:text-zinc-200 whitespace-pre-line">
              {founderBio}
            </p>
          </div>
        </section>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="border border-zinc-900 dark:border-zinc-700 bg-white dark:bg-[#141417] p-6">
            <p className="font-mono-ed text-[11px] font-bold uppercase tracking-[0.18em] text-[#B91C1C] mb-2">
              OFFICIAL DESK
            </p>
            <p className="font-serif text-xl font-bold">{settings.editorName}</p>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">{settings.address}</p>
          </div>
          <div className="border border-zinc-900 dark:border-zinc-700 bg-white dark:bg-[#141417] p-6">
            <p className="font-mono-ed text-[11px] font-bold uppercase tracking-[0.18em] text-[#B91C1C] mb-2">
              DIRECT CONTACT &amp; RIGHTS
            </p>
            <p className="text-sm font-semibold">{settings.email}</p>
            {settings.phone && !String(settings.phone).includes('0000000') && (
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">{settings.phone}</p>
            )}
            <Link
              href="/dmca"
              className="inline-block mt-3 font-mono-ed text-xs font-bold uppercase tracking-wider text-[#B91C1C] underline underline-offset-4"
            >
              Copyright &amp; DMCA Policy
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
