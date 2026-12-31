'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  ArrowRight,
  ArrowUp,
  Briefcase,
  Menu,
  Moon,
  Newspaper,
  Search,
  ShieldCheck,
  Sun,
  X,
} from 'lucide-react';
import { NAV_ITEMS } from '@/lib/demo';
import { applyDarkPreference } from './ThemeClientInit';

export default function SiteHeader({ settings, formattedDate, categories = [] }) {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [isDark, setIsDark] = useState(false);
  const [pendingHref, setPendingHref] = useState('');

  const isAdmin = pathname && pathname.startsWith('/admin');

  const newsCategories =
    categories && categories.length > 0
      ? categories
          .filter((c) => c.showInNav !== false)
          .slice(0, 10)
          .map((c) => ({ label: c.name, href: `/category/${c.slug}` }))
      : NAV_ITEMS.filter((i) => i.href.startsWith('/category/'));

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'));
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
    setSearchOpen(false);
    setPendingHref('');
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

  const activePath = pendingHref || pathname;
  const isActive = (href) => {
    if (href === '/') return activePath === '/';
    return activePath === href || activePath.startsWith(`${href}/`);
  };

  return (
    <>
      {/* Minimalist Probfly-Style Frosted Top Header */}
      <header
        style={{ fontFamily: "'DM Sans', 'Hind Siliguri', system-ui, sans-serif" }}
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? 'bg-white/85 dark:bg-[#050A1F]/85 backdrop-blur-xl shadow-sm border-b border-slate-200/80 dark:border-slate-800/80'
            : 'bg-white/95 dark:bg-[#050A1F]/95 backdrop-blur-md border-b border-slate-200/60 dark:border-slate-800/60'
        }`}
      >
        <div className="max-w-newspaper mx-auto px-4 min-h-[72px] sm:min-h-[82px] py-2 flex items-center justify-between gap-3">
          {/* Left: Clean Menu Pill + DMCA Badge */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
              className="inline-flex items-center gap-2 rounded-full bg-slate-100 dark:bg-slate-800/80 hover:bg-[#0055FF] hover:text-white text-slate-800 dark:text-slate-100 px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition-all duration-300"
            >
              <Menu className="w-4 h-4" />
              <span className="hidden sm:inline">Menu</span>
            </button>

            <a
              href="https://www.dmca.com/Protection/Status.aspx?ID=75f8e735-6d19-4ca9-bf0f-85ba55beff35"
              title="DMCA.com Protection Status"
              className="dmca-badge hidden md:inline-flex items-center opacity-90 hover:opacity-100 transition-opacity"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="https://images.dmca.com/Badges/dmca_protected_sml_120m.png?ID=75f8e735-6d19-4ca9-bf0f-85ba55beff35"
                alt="DMCA.com Protection Status"
                className="h-[20px] w-auto"
              />
            </a>
          </div>

          {/* Center: Large Classic Times New Roman Name + Bangla Name */}
          <Link
            href="/"
            className="flex flex-col items-center text-center group focus:outline-none min-w-0 py-1"
          >
            <span
              style={{ fontFamily: "'Times New Roman', Times, Georgia, serif" }}
              className="text-2xl sm:text-3xl md:text-[38px] font-bold tracking-tight leading-none text-[#050A1F] dark:text-white truncate"
            >
              Jahedul Islam <span className="text-[#0055FF]">Hridoy</span>
            </span>
            <span
              style={{ fontFamily: "'Noto Serif Bengali', 'Hind Siliguri', serif" }}
              className="mt-1 text-xs sm:text-sm font-bold tracking-normal text-slate-600 dark:text-slate-300 leading-tight"
            >
              জাহিদুল ইসলাম হৃদয়
            </span>
          </Link>

          {/* Right: Search + Theme Toggle + Talk to Me Pill */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="Search"
              className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 inline-flex items-center justify-center transition-colors"
            >
              {searchOpen ? <X className="w-4 h-4" /> : <Search className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={toggleColorMode}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Light Mode' : 'Dark Mode'}
              className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 inline-flex items-center justify-center transition-colors"
            >
              {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>

            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#0055FF] hover:bg-[#0044CC] text-white text-xs font-extrabold uppercase tracking-wider px-4 py-2.5 shadow-md shadow-blue-600/20 transition-all duration-300 hover:scale-[1.03]"
            >
              <span>Talk to Me</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Collapsible Search Bar */}
        {searchOpen && (
          <div className="border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#050A1F]/95 px-4 py-3">
            <form onSubmit={handleSearchSubmit} className="max-w-xl mx-auto flex gap-2">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles, reports, topics..."
                autoFocus
                className="flex-1 rounded-full border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white px-4 py-2 text-sm focus:outline-none focus:border-[#0055FF]"
              />
              <button
                type="submit"
                className="rounded-full bg-[#0055FF] hover:bg-[#0044CC] text-white text-xs font-bold uppercase tracking-wider px-5 py-2 transition-colors"
              >
                Search
              </button>
            </form>
          </div>
        )}
      </header>

      {/* Slide-out Full Navigation Drawer */}
      {drawerOpen && (
        <div
          style={{ fontFamily: "'DM Sans', 'Hind Siliguri', system-ui, sans-serif" }}
          className="fixed inset-0 z-50 flex"
        >
          <div
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />
          <aside className="relative w-80 max-w-[85vw] bg-white dark:bg-[#050A1F] h-full shadow-2xl border-r border-slate-200 dark:border-slate-800 flex flex-col overflow-y-auto z-10">
            <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <div>
                <p className="text-base font-extrabold text-slate-900 dark:text-white">
                  Jahedul Islam <span className="text-[#0055FF]">Hridoy</span>
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">{formattedDate}</p>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close menu"
                className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 inline-flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-6 flex-1">
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#0055FF] mb-2.5">
                  Main Pages
                </p>
                <nav className="space-y-1">
                  {[
                    { label: 'Home', href: '/' },
                    { label: 'Work Proof & Portfolio', href: '/portfolio' },
                    { label: 'About Me', href: '/about' },
                    { label: 'News Portal', href: '/news' },
                    { label: 'E-Paper', href: '/epaper' },
                    { label: 'DMCA & Copyright', href: '/dmca' },
                    { label: 'Contact / Hire Me', href: '/contact' },
                  ].map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`block rounded-xl px-3.5 py-2.5 text-sm font-bold transition-colors ${
                        isActive(item.href)
                          ? 'bg-[#0055FF] text-white'
                          : 'text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/70'
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
              </div>

              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400 mb-2.5">
                  News Categories
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {newsCategories.map((cat) => (
                    <Link
                      key={cat.href}
                      href={cat.href}
                      prefetch={false}
                      onClick={() => setPendingHref(cat.href)}
                      className="rounded-full bg-slate-100 dark:bg-slate-800/80 hover:bg-[#0055FF] hover:text-white text-slate-700 dark:text-slate-300 text-xs font-semibold px-3 py-1.5 transition-colors"
                    >
                      {cat.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-5 border-t border-slate-200 dark:border-slate-800">
              <Link
                href="/contact"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#0055FF] hover:bg-[#0044CC] text-white text-xs font-extrabold uppercase tracking-wider py-3 transition-colors"
              >
                <span>Talk to Me</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </aside>
        </div>
      )}

      {/* Global Probfly Floating Frosted-Glass Bottom Pill Dock (all public pages) */}
      {!isAdmin && (
        <nav
          aria-label="Floating site navigation"
          style={{ fontFamily: "'DM Sans', 'Hind Siliguri', system-ui, sans-serif" }}
          className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 max-w-[96vw]"
        >
          <div className="flex items-center gap-1 sm:gap-1.5 rounded-full bg-[#050A1F]/85 backdrop-blur-xl border border-white/20 px-2 py-1.5 shadow-[0_16px_44px_-8px_rgba(0,85,255,0.45)] text-[11px] font-bold uppercase tracking-wider text-slate-200">
            <Link
              href="/"
              onClick={() => pathname !== '/' && setPendingHref('/')}
              className={`px-3 py-2 rounded-full transition-all duration-200 ${
                activePath === '/'
                  ? 'bg-[#0055FF] text-white shadow-md shadow-blue-500/40'
                  : 'hover:bg-white/10 hover:text-white'
              }`}
            >
              Home
            </Link>
            <Link
              href="/portfolio"
              onClick={() => pathname !== '/portfolio' && setPendingHref('/portfolio')}
              className={`inline-flex items-center gap-1 px-3 py-2 rounded-full transition-all duration-200 ${
                isActive('/portfolio')
                  ? 'bg-[#0055FF] text-white shadow-md shadow-blue-500/40'
                  : 'hover:bg-white/10 hover:text-white'
              }`}
            >
              <Briefcase className="w-3 h-3 hidden sm:inline" />
              <span>Portfolio</span>
            </Link>
            <Link
              href="/news"
              onClick={() => pathname !== '/news' && setPendingHref('/news')}
              className={`inline-flex items-center gap-1 px-3 py-2 rounded-full transition-all duration-200 ${
                isActive('/news') || isActive('/category') || isActive('/article')
                  ? 'bg-[#0055FF] text-white shadow-md shadow-blue-500/40'
                  : 'hover:bg-white/10 hover:text-white'
              }`}
            >
              <Newspaper className="w-3 h-3 hidden sm:inline" />
              <span>News</span>
            </Link>
            <Link
              href="/about"
              onClick={() => pathname !== '/about' && setPendingHref('/about')}
              className={`hidden sm:inline-flex items-center gap-1 px-3 py-2 rounded-full transition-all duration-200 ${
                isActive('/about')
                  ? 'bg-[#0055FF] text-white shadow-md shadow-blue-500/40'
                  : 'hover:bg-white/10 hover:text-white'
              }`}
            >
              <ShieldCheck className="w-3 h-3" />
              <span>About</span>
            </Link>
            <Link
              href="/contact"
              onClick={() => pathname !== '/contact' && setPendingHref('/contact')}
              className="px-4 py-2 rounded-full bg-white text-[#050A1F] hover:bg-[#0055FF] hover:text-white transition-all duration-200 hover:scale-105 whitespace-nowrap"
            >
              Talk to Me
            </Link>
            {scrolled && (
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                aria-label="Scroll to top"
                title="Back to top"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#0055FF] text-white inline-flex items-center justify-center transition-all duration-300 shrink-0"
              >
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </nav>
      )}
    </>
  );
}
