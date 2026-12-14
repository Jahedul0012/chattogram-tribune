import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';
import { TribuneLogo } from './Logo';

const FALLBACK_LINKS = [
  { label: 'Chattogram', href: '/category/chattogram' },
  { label: 'Bangladesh', href: '/category/bangladesh' },
  { label: 'Business', href: '/category/business' },
  { label: 'Port & Trade', href: '/category/port-and-trade' },
  { label: 'Coast & Hills', href: '/category/coast-and-hills' },
  { label: 'Sports', href: '/category/sports' },
  { label: 'Opinion', href: '/category/opinion' },
  { label: 'Education', href: '/category/education' },
  { label: 'World', href: '/category/world' },
  { label: 'Showtime', href: '/category/showtime' },
  { label: 'Magazine', href: '/category/magazine' },
  { label: 'E-Paper', href: '/epaper' },
];

export default function SiteFooter({ settings, categories = [] }) {
  const year = new Date().getFullYear();
  const sectionLinks =
    categories && categories.length > 0
      ? [
          ...categories.slice(0, 11).map((c) => ({ label: c.name, href: `/category/${c.slug}` })),
          { label: 'E-Paper', href: '/epaper' },
        ]
      : FALLBACK_LINKS;

  return (
    <footer className="bg-[#0B0F19] text-slate-300 mt-14 border-t-4 border-[var(--accent)]">
      <div className="max-w-newspaper mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Column 1: About */}
          <div className="md:col-span-5">
            <div className="flex justify-start mb-4">
              <TribuneLogo
                tagline={settings?.tagline || 'Official Website · জাহিদুল ইসলাম হৃদয়'}
                size="sm"
                light
                align="left"
              />
            </div>
            <p className="text-sm text-slate-400 leading-relaxed mb-5 max-w-md">
              {settings?.footerText}
            </p>
            <div className="flex flex-wrap gap-3 text-xs font-bold uppercase tracking-wider">
              <Link
                href="/about"
                className="px-3 py-1.5 rounded bg-slate-800/80 text-slate-200 hover:bg-[var(--accent)] hover:text-white transition-colors"
              >
                About Us
              </Link>
              <Link
                href="/contact"
                className="px-3 py-1.5 rounded bg-slate-800/80 text-slate-200 hover:bg-[var(--accent)] hover:text-white transition-colors"
              >
                Contact
              </Link>
              <Link
                href="/epaper"
                className="px-3 py-1.5 rounded bg-slate-800/80 text-slate-200 hover:bg-[var(--accent)] hover:text-white transition-colors"
              >
                E-Paper
              </Link>
              <Link
                href="/dmca"
                className="px-3 py-1.5 rounded bg-slate-800/80 text-slate-200 hover:bg-[var(--accent)] hover:text-white transition-colors"
              >
                DMCA &amp; Copyright
              </Link>
            </div>
          </div>

          {/* Column 2: Sections */}
          <div className="md:col-span-3">
            <h3 className="font-serif text-lg font-bold text-white mb-4 pb-2 border-b border-slate-800 flex items-center gap-2">
              <span className="w-1.5 h-4 bg-[var(--accent)] inline-block" />
              <span>Sections</span>
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {sectionLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-400 hover:text-[var(--accent)] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Connect With Us */}
          <div className="md:col-span-4">
            <h3 className="font-serif text-lg font-bold text-white mb-4 pb-2 border-b border-slate-800 flex items-center gap-2">
              <span className="w-1.5 h-4 bg-[var(--accent)] inline-block" />
              <span>Connect With Us</span>
            </h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />
                <span>{settings?.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[var(--accent)] shrink-0" />
                <span>{settings?.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[var(--accent)] shrink-0" />
                <a
                  href={`mailto:${settings?.email || 'contact@jahedulislamhridoy.com'}`}
                  className="hover:text-white transition-colors"
                >
                  {settings?.email}
                </a>
              </li>
            </ul>

            {/* Social Icons */}
            <div className="mt-6 flex items-center gap-2.5">
              <a
                href={settings?.facebookUrl || 'https://facebook.com'}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-slate-800 hover:bg-[var(--accent)] text-white inline-flex items-center justify-center transition-colors"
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
                className="w-9 h-9 rounded-full bg-slate-800 hover:bg-[var(--accent)] text-white inline-flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href={settings?.youtubeUrl || 'https://youtube.com'}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-full bg-slate-800 hover:bg-[var(--accent)] text-white inline-flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
                </svg>
              </a>
              <a
                href={settings?.instagramUrl || 'https://instagram.com'}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-slate-800 hover:bg-[var(--accent)] text-white inline-flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1.1.4 2.2.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.9c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1.1.4-2.2.4-1.3.1-1.6.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.2-2.2-.4a3.9 3.9 0 0 1-1.4-.9 3.9 3.9 0 0 1-.9-1.4c-.2-.4-.4-1.1-.4-2.2-.1-1.3-.1-1.6-.1-4.9s0-3.6.1-4.9c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1.1-.4 2.2-.4 1.3-.1 1.6-.1 4.9-.1M12 0C8.7 0 8.3 0 7.1.1 5.8.1 4.9.3 4.2.6c-.8.3-1.5.7-2.1 1.4A5.9 5.9 0 0 0 .6 4.2C.3 4.9.1 5.8.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.1 1.3.2 2.1.5 2.9.3.8.7 1.5 1.4 2.1.7.7 1.3 1.1 2.1 1.4.8.3 1.6.5 2.9.5 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c1.3-.1 2.1-.2 2.9-.5.8-.3 1.5-.7 2.1-1.4.7-.7 1.1-1.3 1.4-2.1.3-.8.5-1.6.5-2.9.1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.1-1.3-.2-2.1-.5-2.9a5.9 5.9 0 0 0-1.4-2.1A5.9 5.9 0 0 0 19.8.6c-.8-.3-1.6-.5-2.9-.5C15.7 0 15.3 0 12 0zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.8a1.4 1.4 0 1 0 0 2.9 1.4 1.4 0 0 0 0-2.9z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Strip */}
      <div className="bg-[#05080F] text-slate-400 text-xs border-t border-slate-800/80">
        <div className="max-w-newspaper mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <p>
            &copy; {year} {settings?.siteName || 'Jahedul Islam Hridoy'} ({settings?.domain || 'jahedulislamhridoy.com'}). All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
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
            <p className="text-slate-500">
              {settings?.editorName || 'Jahedul Islam Hridoy'}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
