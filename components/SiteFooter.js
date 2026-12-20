import Link from 'next/link';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';

export default function SiteFooter({ settings }) {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{ fontFamily: "'Manrope', 'Inter', 'Hind Siliguri', system-ui, sans-serif" }}
      className="bg-white dark:bg-[#050814] text-slate-600 dark:text-slate-300 mt-16 border-t border-slate-200 dark:border-slate-800/80 pb-24 overflow-hidden"
    >
      <div className="max-w-newspaper mx-auto px-4 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Column 1: Brand & Social */}
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex flex-col">
              <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#050A1F] dark:text-white">
                Jahedul Islam <span className="text-[#0055FF]">Hridoy</span>
              </span>
              <span
                style={{ fontFamily: "'Noto Serif Bengali', 'Hind Siliguri', serif" }}
                className="text-sm sm:text-base font-bold tracking-normal text-slate-600 dark:text-slate-300 mt-0.5"
              >
                জাহিদুল ইসলাম হৃদয়
              </span>
            </Link>
            <p className="mt-4 text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-md">
              {settings?.footerText ||
                'Digital Trust, Web Engineering, Brand Protection & Independent Publishing by Jahedul Islam Hridoy.'}
            </p>

            {/* Social Icons */}
            <div className="mt-6 flex items-center gap-2.5">
              <a
                href={settings?.facebookUrl || 'https://www.facebook.com/h4idoy'}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-[#0055FF] text-slate-700 dark:text-white hover:text-white inline-flex items-center justify-center transition-all duration-300"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.6c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.4H7.5v3.2h2.7V22h3.3z" />
                </svg>
              </a>
              <a
                href={settings?.twitterUrl || 'https://x.com'}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (Twitter)"
                className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-[#0055FF] text-slate-700 dark:text-white hover:text-white inline-flex items-center justify-center transition-all duration-300"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href={settings?.instagramUrl || 'https://instagram.com'}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-[#0055FF] text-slate-700 dark:text-white hover:text-white inline-flex items-center justify-center transition-all duration-300"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1.1.4 2.2.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.9c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1.1.4-2.2.4-1.3.1-1.6.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.2-2.2-.4a3.9 3.9 0 0 1-1.4-.9 3.9 3.9 0 0 1-.9-1.4c-.2-.4-.4-1.1-.4-2.2-.1-1.3-.1-1.6-.1-4.9s0-3.6.1-4.9c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1.1-.4 2.2-.4 1.3-.1 1.6-.1 4.9-.1M12 0C8.7 0 8.3 0 7.1.1 5.8.1 4.9.3 4.2.6c-.8.3-1.5.7-2.1 1.4A5.9 5.9 0 0 0 .6 4.2C.3 4.9.1 5.8.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.1 1.3.2 2.1.5 2.9.3.8.7 1.5 1.4 2.1.7.7 1.3 1.1 2.1 1.4.8.3 1.6.5 2.9.5 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c1.3-.1 2.1-.2 2.9-.5.8-.3 1.5-.7 2.1-1.4.7-.7 1.1-1.3 1.4-2.1.3-.8.5-1.6.5-2.9.1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.1-1.3-.2-2.1-.5-2.9a5.9 5.9 0 0 0-1.4-2.1A5.9 5.9 0 0 0 19.8.6c-.8-.3-1.6-.5-2.9-.5C15.7 0 15.3 0 12 0zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.8a1.4 1.4 0 1 0 0 2.9 1.4 1.4 0 0 0 0-2.9z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Explore */}
          <div className="md:col-span-3">
            <h3 className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#0055FF] mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm font-semibold">
              {[
                { label: 'Home', href: '/' },
                { label: 'Work Proof & Portfolio', href: '/portfolio' },
                { label: 'About Jahedul', href: '/about' },
                { label: 'News Portal', href: '/news' },
                { label: 'DMCA & Copyright', href: '/dmca' },
                { label: 'Contact', href: '/contact' },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1 text-slate-700 dark:text-slate-300 hover:text-[#0055FF] transition-colors"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-50" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div className="md:col-span-4">
            <h3 className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#0055FF] mb-4">
              Contact Information
            </h3>
            <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#0055FF] shrink-0" />
                <a
                  href={`mailto:${settings?.email || 'contact@jahedulislamhridoy.com'}`}
                  className="hover:text-[#0055FF] transition-colors font-medium"
                >
                  {settings?.email || 'contact@jahedulislamhridoy.com'}
                </a>
              </li>
              {settings?.phone && !String(settings.phone).includes('0000000') && (
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#0055FF] shrink-0" />
                  <span>{settings.phone}</span>
                </li>
              )}
              {settings?.address && (
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#0055FF] shrink-0 mt-0.5" />
                  <span>{settings.address}</span>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Bottom Legal Strip */}
        <div className="mt-10 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p>
            &copy; {year} {settings?.siteName || 'Jahedul Islam Hridoy'} (
            {settings?.domain || 'jahedulislamhridoy.com'}). All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/dmca" className="hover:text-[#0055FF] transition-colors font-semibold">
              DMCA &amp; Terms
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
                className="h-6 w-auto"
              />
            </a>
          </div>
        </div>

        {/* Probfly-Style Oversized Subtle Wordmark */}
        <div
          aria-hidden="true"
          className="mt-8 select-none text-center font-extrabold tracking-[-0.04em] text-4xl sm:text-7xl md:text-8xl uppercase text-slate-900/[0.04] dark:text-white/[0.04] leading-none"
        >
          JAHEDUL ISLAM HRIDOY
        </div>
      </div>
    </footer>
  );
}
