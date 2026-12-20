'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { CloudSun, Menu, Moon, Newspaper, Search, Sun, X } from 'lucide-react';
import { TribuneLogo, CTMonogram } from './Logo';
import { NAV_ITEMS } from '@/lib/demo';
import { applyDarkPreference } from './ThemeClientInit';

export default function SiteHeader({ settings, formattedDate, theme = {}, categories = [] }) {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [isDark, setIsDark] = useState(false);

  const preset = theme.preset || 'jannah-classic';
  const isDarkHeader = preset === 'jannah-dark-header';
  const isDarkNav = preset === 'jannah-classic' || preset === 'jannah-dark-header';

  const navItems =
    categories && categories.length > 0
      ? [
          { label: 'Home', href: '/' },
          ...categories
            .filter((c) => c.showInNav !== false)
            .slice(0, 10)
            .map((c) => ({ label: c.name, href: `/category/${c.slug}` })),
          { label: 'E-Paper', href: '/epaper' },
        ]
      : NAV_ITEMS;

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'));
    const onScroll = () => {
      setScrolled(window.scrollY > 175);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  function toggleColorMode() {
    const next = isDark ? 'light' : 'dark';
    window.localStorage.setItem('jiht-color-mode', next);
    applyDarkPreference(next);
    setIsDark(next === 'dark');
  }

  function handleSearchSubmit(e) {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      router.push('/search');
      return;
    }
    router.push(`/search?q=${encodeURIComponent(trimmed)}`);
    setSearchOpen(false);
  }

  const isActive = (href) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header
        className={`w-full transition-colors ${
          isDarkHeader
            ? 'bg-[#0B0F19] text-white border-b border-slate-800'
            : 'bg-white dark:bg-[#0B0F19] border-b border-slate-200 dark:border-slate-800'
        }`}
      >
        {/* Jannah Top Utility Bar */}
        <div className="bg-[#0F172A] text-slate-300 border-b border-slate-800/80">
          <div className="max-w-newspaper mx-auto px-4 h-9 flex items-center justify-between gap-3 text-[11px] font-sans">
            <div className="flex items-center gap-3 min-w-0">
              <span className="font-medium text-slate-200 truncate">{formattedDate}</span>
              <span className="hidden sm:inline text-slate-600">|</span>
              <span className="hidden sm:inline-flex items-center gap-1 text-slate-300">
                <CloudSun className="w-3.5 h-3.5 text-[var(--accent)]" />
                <span>Chattogram 26&deg;C</span>
              </span>
              <span className="hidden md:inline text-slate-600">|</span>
              <span className="hidden md:inline text-[var(--accent)] font-semibold tracking-wide">
                {settings?.domain || 'jahedulislamhridoy.com'}
              </span>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <nav aria-label="Utility links" className="hidden sm:flex items-center gap-3.5">
                <Link href="/news" className="hover:text-white transition-colors">
                  News
                </Link>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Me
                </Link>
                <Link href="/portfolio" className="text-[var(--accent)] font-semibold hover:text-white transition-colors">
                  Portfolio
                </Link>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
                <Link
                  href="/epaper"
                  className="inline-flex items-center gap-1 text-white font-semibold hover:text-[var(--accent)] transition-colors"
                >
                  <Newspaper className="w-3 h-3 text-[var(--accent)]" />
                  <span>E-Paper</span>
                </Link>
              </nav>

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
                  className="h-[19px] w-auto"
                />
              </a>

              <button
                type="button"
                onClick={toggleColorMode}
                aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                title={isDark ? 'Light Mode' : 'Dark Mode'}
                className="inline-flex items-center gap-1.5 px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors"
              >
                {isDark ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5" />}
                <span className="hidden sm:inline text-[10px] font-semibold uppercase tracking-wider">
                  {isDark ? 'Light' : 'Dark'}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Masthead */}
        <div className="max-w-newspaper mx-auto px-4 py-4 sm:py-6">
          <div className="grid grid-cols-[44px_1fr_auto] items-center gap-3">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open sections menu"
              className={`w-10 h-10 inline-flex items-center justify-center rounded border transition-colors ${
                isDarkHeader
                  ? 'border-slate-700 text-slate-200 hover:border-[var(--accent)] hover:text-white'
                  : 'border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-[var(--accent)] hover:text-[var(--accent)]'
              }`}
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="flex justify-center text-center">
              <TribuneLogo
                tagline={settings?.tagline || 'Official Website · জাহিদুল ইসলাম হৃদয়'}
                light={isDarkHeader}
              />
            </div>

            <div className="flex items-center gap-2 justify-self-end">
              <button
                type="button"
                onClick={() => setSearchOpen((v) => !v)}
                aria-label="Toggle search"
                className={`w-10 h-10 inline-flex items-center justify-center rounded border transition-colors ${
                  isDarkHeader
                    ? 'border-slate-700 text-slate-200 hover:border-[var(--accent)] hover:text-white'
                    : 'border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-[var(--accent)] hover:text-[var(--accent)]'
                }`}
              >
                {searchOpen ? <X className="w-5 h-5" /> : <Search className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {searchOpen && (
            <form
              onSubmit={handleSearchSubmit}
              className="mt-4 max-w-xl mx-auto flex items-center gap-2 border border-slate-300 dark:border-slate-700 rounded-md px-3 py-1.5 bg-white dark:bg-slate-900 focus-within:border-[var(--accent)] shadow-sm"
            >
              <Search className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search stories, districts, topics..."
                className="w-full text-sm bg-transparent text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none py-1"
                autoFocus
              />
              <button
                type="submit"
                className="bg-[var(--accent)] hover:bg-[var(--accent-dark)] text-white text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded transition-colors shrink-0"
              >
                Search
              </button>
            </form>
          )}
        </div>

        {/* Jannah Primary Navigation Bar */}
        <nav
          aria-label="Primary navigation"
          className={
            isDarkNav
              ? 'bg-[#111827] border-t border-slate-800 border-b-[3px] border-b-[var(--accent)] text-white'
              : 'bg-white dark:bg-[#111827] border-t border-slate-900 dark:border-slate-800 border-b-2 border-b-[var(--accent)] text-slate-900 dark:text-white'
          }
        >
          <div className="max-w-newspaper mx-auto px-4">
            <ul className="flex items-center lg:justify-center gap-0.5 overflow-x-auto no-scrollbar">
              {navItems.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href} className="shrink-0">
                    <Link
                      href={item.href}
                      className={`block px-3 py-3 text-[12px] sm:text-[13px] font-bold uppercase tracking-wider transition-colors whitespace-nowrap ${
                        isDarkNav
                          ? active
                            ? 'bg-[var(--accent)] text-white'
                            : 'text-slate-200 hover:bg-slate-800 hover:text-white'
                          : active
                          ? 'bg-[var(--accent)] text-white'
                          : 'text-slate-900 dark:text-slate-200 hover:text-[var(--accent)]'
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </nav>
      </header>

      {/* Sticky Compact Bar on Scroll */}
      <div
        aria-hidden={!scrolled}
        className={`fixed top-0 inset-x-0 z-40 bg-white/95 dark:bg-[#0B0F19]/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 shadow-md transition-transform duration-200 ${
          scrolled ? 'translate-y-0' : '-translate-y-full pointer-events-none'
        }`}
      >
        <div className="max-w-newspaper mx-auto px-4 h-12 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open sections menu"
              className="p-1.5 text-slate-800 dark:text-slate-200 hover:text-[var(--accent)]"
            >
              <Menu className="w-5 h-5" />
            </button>
            <CTMonogram />
          </div>

          <div className="hidden md:flex items-center gap-4 overflow-x-auto no-scrollbar">
            {navItems.slice(0, 9).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-colors ${
                  isActive(item.href)
                    ? 'text-[var(--accent)]'
                    : 'text-slate-700 dark:text-slate-300 hover:text-[var(--accent)]'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={toggleColorMode}
              aria-label="Toggle color mode"
              className="p-1.5 text-slate-700 dark:text-slate-300 hover:text-[var(--accent)]"
            >
              {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>
            <Link
              href="/search"
              aria-label="Search stories"
              className="p-1.5 text-slate-800 dark:text-slate-200 hover:text-[var(--accent)]"
            >
              <Search className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Slide-out Navigation Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-80 max-w-[85vw] bg-white dark:bg-[#0B0F19] h-full overflow-y-auto shadow-2xl flex flex-col border-r border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-slate-800">
              <CTMonogram />
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close menu"
                className="p-1.5 text-slate-600 dark:text-slate-300 hover:text-[var(--accent)]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 flex-1">
              <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-3">
                News Sections
              </p>
              <ul className="space-y-1">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`block px-3 py-2 rounded text-sm font-semibold transition-colors ${
                        isActive(item.href)
                          ? 'bg-[var(--accent)] text-white'
                          : 'text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-[var(--accent)]'
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/category/coast-and-hills"
                    className="block px-3 py-2 rounded text-sm font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-[var(--accent)]"
                  >
                    Coast &amp; Hills
                  </Link>
                </li>
                <li>
                  <Link
                    href="/category/education"
                    className="block px-3 py-2 rounded text-sm font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-[var(--accent)]"
                  >
                    Education
                  </Link>
                </li>
              </ul>

              <hr className="my-5 border-slate-200 dark:border-slate-800" />

              <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-3">
                Newsroom
              </p>
              <ul className="space-y-1 text-sm">
                <li>
                  <Link
                    href="/search"
                    className="block px-3 py-2 rounded text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    Search Archive
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="block px-3 py-2 rounded text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="block px-3 py-2 rounded text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    Contact Newsroom
                  </Link>
                </li>
                <li>
                  <Link
                    href="/admin"
                    className="block px-3 py-2 rounded text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    Admin Portal
                  </Link>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
