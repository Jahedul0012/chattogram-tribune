import Link from 'next/link';

export default function SiteFooter({ settings }) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#ECE9E1] dark:bg-[#09090B] text-zinc-700 dark:text-zinc-300 mt-16 border-t-2 border-zinc-900 dark:border-zinc-700">
      <div className="max-w-newspaper mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-zinc-400/60 dark:border-zinc-800">
          {/* Column 1: Editorial Identity */}
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex flex-col">
              <span
                style={{ fontFamily: "'Times New Roman', Times, Georgia, serif" }}
                className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111111] dark:text-[#F4F3EF]"
              >
                Jahedul Islam <span className="text-[#B91C1C]">Hridoy</span>
              </span>
              <span
                style={{ fontFamily: "'Noto Serif Bengali', 'Hind Siliguri', serif" }}
                className="text-sm font-bold tracking-normal text-zinc-600 dark:text-zinc-400 mt-0.5"
              >
                জাহিদুল ইসলাম হৃদয়
              </span>
            </Link>
            <p className="mt-4 text-sm text-zinc-700 dark:text-zinc-400 leading-relaxed max-w-md">
              {settings?.footerText ||
                'Independent publishing, digital security, DMCA protection, and web engineering by Jahedul Islam Hridoy.'}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4 font-mono-ed text-xs uppercase tracking-wider">
              <a
                href={settings?.facebookUrl || 'https://www.facebook.com/h4idoy'}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 text-zinc-900 dark:text-zinc-100 hover:text-[#B91C1C]"
              >
                Facebook
              </a>
              <span className="text-zinc-400">/</span>
              <a
                href="https://github.com/Jahedul0012"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 text-zinc-900 dark:text-zinc-100 hover:text-[#B91C1C]"
              >
                GitHub
              </a>
            </div>
          </div>

          {/* Column 2: Directory */}
          <div className="md:col-span-3">
            <p className="font-mono-ed text-[11px] font-bold uppercase tracking-[0.18em] text-[#B91C1C] border-b border-zinc-400/60 dark:border-zinc-800 pb-2 mb-4">
              INDEX
            </p>
            <ul className="space-y-2.5 text-sm font-medium">
              {[
                { label: 'Home', href: '/' },
                { label: 'Work Proof & Portfolio', href: '/portfolio' },
                { label: 'News Portal', href: '/news' },
                { label: 'About Me', href: '/about' },
                { label: 'DMCA & Copyright Policy', href: '/dmca' },
                { label: 'Contact', href: '/contact' },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-zinc-800 dark:text-zinc-300 hover:text-[#B91C1C] hover:underline underline-offset-4 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Desk & Verification */}
          <div className="md:col-span-4">
            <p className="font-mono-ed text-[11px] font-bold uppercase tracking-[0.18em] text-[#B91C1C] border-b border-zinc-400/60 dark:border-zinc-800 pb-2 mb-4">
              DESK &amp; CONTACT
            </p>
            <div className="space-y-2.5 text-sm text-zinc-700 dark:text-zinc-400">
              <p>
                <span className="font-mono-ed text-[11px] uppercase text-zinc-500 block">
                  Email
                </span>
                <a
                  href={`mailto:${settings?.email || 'contact@jahedulislamhridoy.com'}`}
                  className="text-zinc-900 dark:text-zinc-100 font-semibold hover:text-[#B91C1C] underline underline-offset-4"
                >
                  {settings?.email || 'contact@jahedulislamhridoy.com'}
                </a>
              </p>
              {settings?.phone && !String(settings.phone).includes('0000000') && (
                <p>
                  <span className="font-mono-ed text-[11px] uppercase text-zinc-500 block">
                    Phone
                  </span>
                  <span className="text-zinc-900 dark:text-zinc-100">{settings.phone}</span>
                </p>
              )}
              {settings?.address && (
                <p>
                  <span className="font-mono-ed text-[11px] uppercase text-zinc-500 block">
                    Desk
                  </span>
                  <span>{settings.address}</span>
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Official DMCA Strip */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono-ed text-xs text-zinc-600 dark:text-zinc-400">
          <p>
            &copy; {year} {settings?.siteName || 'Jahedul Islam Hridoy'} &middot;{' '}
            {settings?.domain || 'jahedulislamhridoy.com'}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/dmca" className="underline underline-offset-4 hover:text-[#B91C1C]">
              DMCA Notice
            </Link>
            <a
              href="https://www.dmca.com/Protection/Status.aspx?ID=75f8e735-6d19-4ca9-bf0f-85ba55beff35"
              title="DMCA.com Protection Status"
              className="dmca-badge inline-flex items-center"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="https://images.dmca.com/Badges/dmca_protected_sml_120m.png?ID=75f8e735-6d19-4ca9-bf0f-85ba55beff35"
                alt="DMCA.com Protection Status"
                className="h-5 w-auto"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
