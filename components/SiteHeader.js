'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, Moon, Search, Sun, X } from 'lucide-react';
import { NAV_ITEMS } from '@/lib/demo';
import { applyDarkPreference } from './ThemeClientInit';

export default function SiteHeader({ settings, formattedDate, categories = [] }) {
  const pathname = usePathname();
  const router = useRouter();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [isDark, setIsDark] = useState(false);

  const newsCategories =
    categories && categories.length > 0
      ? categories
          .filter((c) => c.showInNav !== false)
          .slice(0, 10)
          .map((c) => ({ label: c.name, href: `/category/${c.slug}` }))
      : NAV_ITEMS.filter((i) => i.href.startsWith('/category/'));

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'));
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

  const mainNav = [
    { label: 'Index', href: '/' },
    { label: 'Work Proof', href: '/portfolio' },
    { label: 'News Portal', href: '/news' },
    { label: 'About', href: '/about' },
    { label: 'DMCA', href: '/dmca' },
  ];

  return (
    <>
      {/* Editorial / Cyber-Journalism Sticky Header (Sharp 1px Hairline Borders, Zero Floating Dock) */}
      <header className="sticky top-0 z-40 w-full bg-[#F6F4EF]/95 dark:bg-[#0C0C0E]/95 backdrop-blur-sm border-b border-zinc-900 dark:border-zinc-700">
        {/* Top Masthead Strip */}
        <div className="border-b border-zinc-300 dark:border-zinc-800">
          <div className="max-w-newspaper mx-auto px-4 h-9 flex items-center justify-between gap-3 font-mono-ed text-[11px] uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
            <div className="flex items-center gap-3 min-w-0">
              <span className="truncate">{formattedDate}</span>
              <span className="hidden sm:inline text-zinc-400">/</span>
              <span className="hidden sm:inline text-zinc-900 dark:text-zinc-200 font-semibold">
                {settings?.domain || 'jahedulislamhridoy.com'}
              </span>
            </div>

            <div className="flex items-center gap-3 shrink-0">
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
                  className="h-[18px] w-auto"
                />
              </a>
              <button
                type="button"
                onClick={toggleColorMode}
                aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                className="inline-flex items-center gap-1 text-zinc-800 dark:text-zinc-200 hover:text-[#B91C1C] transition-colors font-semibold"
              >
                {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
                <span className="hidden sm:inline">{isDark ? 'Paper' : 'Ink'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Main Navigation Row */}
        <div className="max-w-newspaper mx-auto px-4 py-3 flex items-center justify-between gap-4">
          {/* Left: Mobile Menu + Brand Masthead */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
              className="lg:hidden border border-zinc-900 dark:border-zinc-600 p-2 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-900 hover:text-white dark:hover:bg-white dark:hover:text-zinc-900 transition-colors"
            >
              <Menu className="w-4 h-4" />
            </button>

            <Link href="/" className="flex flex-col items-start min-w-0 group focus:outline-none">
              <span
                style={{ fontFamily: "'Times New Roman', Times, Georgia, serif" }}
                className="text-2xl sm:text-3xl md:text-[34px] font-bold tracking-tight leading-none text-[#111111] dark:text-[#F4F3EF] truncate"
              >
                Jahedul Islam <span className="text-[#B91C1C]">Hridoy</span>
              </span>
              <span
                style={{ fontFamily: "'Noto Serif Bengali', 'Hind Siliguri', serif" }}
                className="mt-0.5 text-xs sm:text-[13px] font-bold tracking-normal text-zinc-600 dark:text-zinc-400 leading-tight"
              >
                জাহিদুল ইসলাম হৃদয়
              </span>
            </Link>
          </div>

          {/* Center/Right: Sharp Editorial Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 font-mono-ed text-xs uppercase tracking-[0.14em]"
          >
            {mainNav.map((item) => {
              const active =
                item.href === '/'
                  ? pathname === '/'
                  : isActive(item.href) ||
                    (item.href === '/news' &&
                      (isActive('/category') || isActive('/article') || isActive('/epaper')));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`py-1 border-b-2 transition-colors font-semibold ${
                    active
                      ? 'border-[#B91C1C] text-[#111111] dark:text-white'
                      : 'border-transparent text-zinc-600 dark:text-zinc-400 hover:text-[#111111] dark:hover:text-white hover:border-zinc-400'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Search + Sharp Contact Button */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="Search"
              className="border border-zinc-400 dark:border-zinc-700 hover:border-zinc-900 dark:hover:border-white p-2 text-zinc-800 dark:text-zinc-200 transition-colors"
            >
              {searchOpen ? <X className="w-4 h-4" /> : <Search className="w-4 h-4" />}
            </button>

            <Link
              href="/contact"
              className="hidden sm:inline-block bg-[#111111] dark:bg-[#F4F3EF] text-[#F6F4EF] dark:text-[#111111] hover:bg-[#B91C1C] dark:hover:bg-[#B91C1C] dark:hover:text-white font-mono-ed text-[11px] font-bold uppercase tracking-[0.15em] px-4 py-2.5 border border-[#111111] dark:border-[#F4F3EF] transition-colors"
            >
              Contact
            </Link>
          </div>
        </div>

        {/* Collapsible Search Row */}
        {searchOpen && (
          <div className="border-t border-zinc-300 dark:border-zinc-800 bg-[#F6F4EF] dark:bg-[#0C0C0E] px-4 py-3">
            <form onSubmit={handleSearchSubmit} className="max-w-xl mx-auto flex gap-2">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles, reports, case archives..."
                autoFocus
                className="flex-1 border border-zinc-900 dark:border-zinc-600 bg-white dark:bg-[#141417] text-zinc-900 dark:text-white px-3.5 py-2 text-sm focus:outline-none focus:border-[#B91C1C]"
              />
              <button
                type="submit"
                className="bg-[#B91C1C] hover:bg-[#991B1B] text-white font-mono-ed text-xs font-bold uppercase tracking-wider px-5 py-2 transition-colors"
              >
                Search
              </button>
            </form>
          </div>
        )}
      </header>

      {/* Mobile / Drawer Index */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />
          <aside className="relative w-80 max-w-[86vw] bg-[#F6F4EF] dark:bg-[#0C0C0E] h-full border-r-2 border-zinc-900 dark:border-zinc-700 flex flex-col overflow-y-auto z-10">
            <div className="p-5 border-b border-zinc-900 dark:border-zinc-700 flex items-center justify-between">
              <div>
                <p
                  style={{ fontFamily: "'Times New Roman', Times, Georgia, serif" }}
                  className="text-xl font-bold text-[#111111] dark:text-white"
                >
                  Jahedul Islam <span className="text-[#B91C1C]">Hridoy</span>
                </p>
                <p className="font-mono-ed text-[10px] uppercase tracking-wider text-zinc-500">
                  {formattedDate}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close menu"
                className="border border-zinc-900 dark:border-zinc-600 p-1.5 text-zinc-900 dark:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-6 flex-1">
              <div>
                <p className="font-mono-ed text-[10px] font-bold uppercase tracking-[0.2em] text-[#B91C1C] border-b border-zinc-300 dark:border-zinc-800 pb-1.5 mb-3">
                  01 — SITE DIRECTORY
                </p>
                <nav className="divide-y divide-zinc-200 dark:divide-zinc-800">
                  {[
                    { label: 'Index / Home', href: '/' },
                    { label: 'Work Proof & Portfolio', href: '/portfolio' },
                    { label: 'News Portal', href: '/news' },
                    { label: 'About Me', href: '/about' },
                    { label: 'E-Paper', href: '/epaper' },
                    { label: 'DMCA & Copyright', href: '/dmca' },
                    { label: 'Contact', href: '/contact' },
                  ].map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`block py-2.5 text-sm font-semibold transition-colors ${
                        isActive(item.href)
                          ? 'text-[#B91C1C] font-bold'
                          : 'text-zinc-900 dark:text-zinc-200 hover:text-[#B91C1C]'
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
              </div>

              <div>
                <p className="font-mono-ed text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500 border-b border-zinc-300 dark:border-zinc-800 pb-1.5 mb-3">
                  02 — NEWS SECTIONS
                </p>
                <div className="flex flex-wrap gap-x-3 gap-y-2 font-mono-ed text-xs">
                  {newsCategories.map((cat) => (
                    <Link
                      key={cat.href}
                      href={cat.href}
                      className="text-zinc-700 dark:text-zinc-300 hover:text-[#B91C1C] underline underline-offset-4"
                    >
                      {cat.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
