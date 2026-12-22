'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  BadgeCheck,
  Code2,
  Cpu,
  Globe,
  Layers,
  MessageCircle,
  MessageSquare,
  Minus,
  Newspaper,
  Plus,
  Shield,
  ShieldCheck,
  Sparkles,
  Star,
  X,
  Zap,
} from 'lucide-react';
import NewsImage from './NewsImage';

const HERO_CUTOUT_URL = '/api/media/6b2aa3653aab19c165826ca9';

const FLOATING_TAGS_LEFT = [
  'ACCOUNT RECOVERY',
  'BRAND PROTECTION',
  'DMCA SECURITY',
  'VERIFICATION SUPPORT',
];

const FLOATING_TAGS_RIGHT = [
  'WEB & AUTOMATION',
  'CUSTOM TOOLS',
  'DIGITAL CREATION',
  'INDEPENDENT MEDIA',
];

const SERVICES = [
  {
    num: '01',
    title: 'Web, Software & Automation',
    subtitle: 'Modern full-stack web apps, custom portals, and cloud-deployed tools.',
    desc: 'From high-speed Next.js platforms and MongoDB backends to custom admin studios, Cloudflare security, and automated web workflows built for real-world performance.',
    tags: ['Next.js & React', 'MongoDB & APIs', 'Cloudflare Security', 'Automation Tools'],
    bg: 'bg-[#DCEBFF] text-[#0B1221]',
    pill: 'bg-[#0055FF] text-white',
    href: '/portfolio',
    cta: 'Explore Projects',
    icon: Code2,
  },
  {
    num: '02',
    title: 'Social Media Security & Recovery Support',
    subtitle: 'Guiding creators and individuals through official protection channels.',
    desc: 'Helping people secure compromised social accounts, strengthen two-factor security, and navigate official platform recovery and impersonation reporting workflows.',
    tags: ['Account Security', 'Official Appeals', 'Impersonation Help', 'Profile Hardening'],
    bg: 'bg-[#D9F8E5] text-[#0B1F16]',
    pill: 'bg-[#059669] text-white',
    href: '/contact',
    cta: 'Get Support',
    icon: ShieldCheck,
  },
  {
    num: '03',
    title: 'Brand Protection & Content Rights',
    subtitle: 'Keep your original media, identity, and digital publishing protected.',
    desc: 'Implementing site-wide watermarking, hotlink protection, DMCA ownership proofs, canonical metadata, and structured schema so your original work stays verifiable.',
    tags: ['DMCA Policy & Proofs', 'Hotlink Shield', 'SEO Canonical', 'Anti-Scrape'],
    bg: 'bg-[#FEF3C7] text-[#261805]',
    pill: 'bg-[#D97706] text-white',
    href: '/dmca',
    cta: 'View DMCA Policy',
    icon: Shield,
  },
  {
    num: '04',
    title: 'Digital Creation & Community Growth',
    subtitle: 'Engaging storytelling, short-form video, and 26K+ social reach.',
    desc: 'Building authentic digital presence through high-impact reels, personal brand positioning, visual design, and audience engagement across Facebook and the web.',
    tags: ['26K+ Audience', 'Short-Form Reels', 'Visual Identity', 'Personal Branding'],
    bg: 'bg-[#EDE9FE] text-[#1A103D]',
    pill: 'bg-[#6D28D9] text-white',
    href: 'https://www.facebook.com/h4idoy',
    external: true,
    cta: 'Follow on Facebook',
    icon: Sparkles,
  },
  {
    num: '05',
    title: 'Custom Tools & Productivity Utilities',
    subtitle: 'Purpose-built utilities like Auto State Maker and web dashboards.',
    desc: 'Designing lightweight, fast digital utilities and web-based tools that simplify repetitive tasks with clean interfaces and reliable output.',
    tags: ['Auto State Maker', 'Web Utilities', 'Fast UI', 'Custom Workflows'],
    bg: 'bg-[#FFE4E6] text-[#2A0A12]',
    pill: 'bg-[#E11D48] text-white',
    href: '/portfolio',
    cta: 'See Tools Showcase',
    icon: Cpu,
  },
  {
    num: '06',
    title: 'Independent Digital News & Media',
    subtitle: 'Original reporting, articles, photo & video stories on jahedulislamhridoy.com.',
    desc: 'Running an independent digital publication covering national affairs, technology, trade, and stories that matter — complete with live video streaming and archive.',
    tags: ['Live Articles', 'Video Reports', 'E-Paper', 'Verified Publisher'],
    bg: 'bg-[#E0F2FE] text-[#082032]',
    pill: 'bg-[#0284C7] text-white',
    href: '/news',
    cta: 'Open News Portal',
    icon: Newspaper,
  },
];

const FAQS = [
  {
    q: 'What services and projects does Jahedul Islam Hridoy work on?',
    a: 'I build modern web platforms (Next.js, React, MongoDB), custom productivity tools, personal brand websites, and provide official social media security & account recovery guidance alongside digital content creation.',
  },
  {
    q: 'Where can I see your tools, websites, and project screenshots?',
    a: 'You can visit the dedicated Portfolio page (/portfolio) to browse screenshots, descriptions, tech stacks, and live links for all featured projects and tools.',
  },
  {
    q: 'Where are all the news articles and blog posts located?',
    a: 'The latest articles appear right below in the Journal section, and the complete news portal with every category and E-Paper is available anytime at /news.',
  },
  {
    q: 'How can I contact you for a project or collaboration?',
    a: 'Click "Talk to Me" in the floating menu to open the Contact page (/contact), or reach out directly via my official Facebook profile (facebook.com/h4idoy).',
  },
  {
    q: 'Is all content on jahedulislamhridoy.com DMCA protected?',
    a: 'Yes. Every page is protected with official DMCA tracking, canonical ownership schema, Cloudflare anti-scrape & hotlink shields, and transparent copyright policies (/dmca).',
  },
];

const MARQUEE_ITEMS = [
  'WEB & AUTOMATION',
  'ACCOUNT SECURITY SUPPORT',
  'CUSTOM TOOLS',
  'DIGITAL CREATION',
  'BRAND PROTECTION',
  'NEXT.JS & CLOUD',
  'DMCA COMPLIANCE',
  'INDEPENDENT MEDIA',
];

export default function ProbflyHome({ settings = {}, latestArticles = [], projects = [] }) {
  const [openFaq, setOpenFaq] = useState(0);
  const [activeNav, setActiveNav] = useState('home');
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [previewProof, setPreviewProof] = useState(null);

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll('.pf-reveal'));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    nodes.forEach((el) => io.observe(el));

    const onScroll = () => {
      const y = window.scrollY || 0;
      setShowTopBtn(y > 380);
      const servicesEl = document.getElementById('services');
      const journalEl = document.getElementById('journal');
      const sTop = servicesEl ? servicesEl.offsetTop - 220 : Infinity;
      const jTop = journalEl ? journalEl.offsetTop - 220 : Infinity;
      if (y >= jTop) setActiveNav('journal');
      else if (y >= sTop) setActiveNav('services');
      else setActiveNav('home');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const founderName = settings?.founderName || 'Jahedul Islam Hridoy';
  const founderAvatar = (settings?.founderAvatar || '').trim();
  const facebookUrl =
    settings?.facebookUrl && settings.facebookUrl !== 'https://facebook.com'
      ? settings.facebookUrl
      : 'https://www.facebook.com/h4idoy';
  const whatsappUrl = (settings?.whatsappUrl || '').trim();
  const telegramUrl = (settings?.telegramUrl || '').trim();
  const quickChatUrl = whatsappUrl || telegramUrl || 'https://m.me/h4idoy';
  const quickChatLabel = whatsappUrl
    ? 'WhatsApp Chat'
    : telegramUrl
      ? 'Telegram Chat'
      : 'Messenger';

  const journalPosts = (latestArticles || []).slice(0, 6);
  const heroProofs = (projects || []).filter((p) => p && p.screenshotUrl).slice(0, 6);
  const leftHeroProofs = [heroProofs[0], heroProofs[2]].filter(Boolean);
  const rightHeroProofs = [heroProofs[1], heroProofs[4] || heroProofs[3]].filter(Boolean);

  return (
    <div
      style={{ fontFamily: "'DM Sans', 'Hind Siliguri', system-ui, sans-serif" }}
      className="relative pb-24"
    >
      {/* 1. HERO SECTION (Probfly-inspired dot-grid + sky-blue aura + floating service tags) */}
      <section className="pf-dot-grid relative overflow-hidden border-b border-slate-200/80 dark:border-slate-800 pt-10 pb-16 sm:pt-14 sm:pb-24">
        <div className="max-w-newspaper mx-auto px-4 text-center relative z-10">
          {/* Social Proof Pill */}
          <a
            href={facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-white/90 dark:bg-slate-900/90 backdrop-blur border border-slate-200 dark:border-slate-700 px-4 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 shadow-sm hover:border-[#0055FF] transition-colors mb-6"
          >
            <BadgeCheck className="w-4 h-4 text-[#0055FF]" />
            <span>Verified Creator</span>
            <span className="text-slate-300 dark:text-slate-600">|</span>
            <span className="inline-flex items-center gap-0.5 text-amber-500">
              <Star className="w-3.5 h-3.5 fill-current" />
              <Star className="w-3.5 h-3.5 fill-current" />
              <Star className="w-3.5 h-3.5 fill-current" />
              <Star className="w-3.5 h-3.5 fill-current" />
              <Star className="w-3.5 h-3.5 fill-current" />
            </span>
            <span className="font-bold text-slate-900 dark:text-white">26K+ Followers</span>
          </a>

          {/* Headline */}
          <h1 className="text-4xl sm:text-6xl md:text-[68px] font-extrabold tracking-[-0.03em] leading-[1.06] text-[#050A1F] dark:text-white max-w-4xl mx-auto">
            Digital Security,{' '}
            <span className="text-[#0055FF]">Web &amp; Media</span>
          </h1>

          <p className="mt-4 text-base sm:text-xl font-medium text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Official site of{' '}
            <strong className="text-slate-900 dark:text-white">{founderName}</strong>{' '}
            <span
              style={{ fontFamily: "'Noto Serif Bengali', 'Hind Siliguri', serif" }}
              className="font-bold tracking-normal text-[#0055FF] dark:text-blue-400"
            >
              (জাহিদুল ইসলাম হৃদয়)
            </span>{' '}
            for social media protection, web projects, and independent reporting.
          </p>

          {/* Hero CTA Pills */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#0055FF] hover:bg-[#0044CC] text-white text-xs sm:text-sm font-bold uppercase tracking-wider px-6 py-3.5 shadow-lg shadow-blue-600/25 transition-all"
            >
              <span>Talk to Me</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 rounded-full bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white text-xs sm:text-sm font-bold uppercase tracking-wider px-6 py-3.5 transition-all"
            >
              <span>Explore Portfolio</span>
              <ArrowUpRight className="w-4 h-4 text-[#0055FF]" />
            </Link>
            <Link
              href="/news"
              className="inline-flex items-center gap-2 rounded-full bg-slate-900 dark:bg-white/10 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold uppercase tracking-wider px-5 py-3.5 transition-all"
            >
              <Newspaper className="w-4 h-4" />
              <span>News Portal</span>
            </Link>
            <a
              href={quickChatUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold uppercase tracking-wider px-5 py-3.5 shadow-md shadow-emerald-600/20 transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{quickChatLabel}</span>
            </a>
          </div>

          {/* Probfly-Style Smiling Cutout Portrait + Flying Real Work Proof Cards Stage */}
          <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 items-center gap-6 max-w-6xl mx-auto">
            {/* Left Flying Work Proof Cards Wing */}
            <div className="hidden lg:flex flex-col items-end gap-4 lg:col-span-4 pr-2">
              <span
                style={{ marginRight: '18px', animationDelay: '0.2s' }}
                className="pf-float-slow inline-flex items-center gap-2 rounded-full bg-white/95 dark:bg-slate-900/90 backdrop-blur border border-slate-200/90 dark:border-slate-700 px-4 py-1.5 text-[10px] font-extrabold tracking-widest text-slate-800 dark:text-slate-200 shadow-md"
              >
                <span className="w-2 h-2 rounded-full bg-[#0055FF]" />
                <span>ACCOUNT RECOVERY &middot; DMCA</span>
              </span>

              {leftHeroProofs.map((proof, idx) => (
                <button
                  key={proof._id}
                  type="button"
                  onClick={() => setPreviewProof(proof)}
                  style={{
                    marginRight: idx === 0 ? '0px' : '24px',
                    animationDelay: `${idx * 0.8}s`,
                  }}
                  className={`${
                    idx === 0 ? 'pf-proof-orbit-1' : 'pf-proof-orbit-2'
                  } group text-left w-full max-w-[300px] rounded-2xl bg-white/95 dark:bg-[#0D152B]/95 backdrop-blur-md border border-slate-200/90 dark:border-blue-500/30 hover:border-[#0055FF] p-2.5 shadow-xl shadow-blue-950/10 transition-colors flex items-center gap-3 cursor-pointer`}
                >
                  <div className="w-16 h-12 rounded-xl overflow-hidden bg-slate-900 border border-slate-200 dark:border-slate-700 shrink-0">
                    <img
                      src={proof.screenshotUrl}
                      alt={proof.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="inline-flex items-center gap-1 text-[9px] font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="truncate">{proof.category || 'Work Proof'}</span>
                    </div>
                    <p className="text-xs font-extrabold text-slate-900 dark:text-white group-hover:text-[#0055FF] truncate leading-snug mt-0.5">
                      {proof.title}
                    </p>
                    <p className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 mt-0.5">
                      Verified Proof &middot; Click to View
                    </p>
                  </div>
                </button>
              ))}

              <span
                style={{ marginRight: '8px', animationDelay: '1.1s' }}
                className="pf-float-alt inline-flex items-center gap-2 rounded-full bg-white/95 dark:bg-slate-900/90 backdrop-blur border border-slate-200/90 dark:border-slate-700 px-4 py-1.5 text-[10px] font-extrabold tracking-widest text-slate-800 dark:text-slate-200 shadow-md"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>FAKE PAGE TAKEDOWNS</span>
              </span>
            </div>

            {/* Center Transparent Smiling Cutout Portrait (Probfly-style studio glow) */}
            <div className="lg:col-span-4 flex flex-col items-center">
              <div className="relative flex flex-col items-center">
                {/* Soft Probfly sky-blue aura glow behind shoulders */}
                <div
                  aria-hidden="true"
                  className="pf-aura absolute top-6 inset-x-2 bottom-4 rounded-full bg-gradient-to-tr from-[#0055FF]/35 via-sky-400/25 to-blue-300/15 blur-3xl pointer-events-none"
                />
                <div
                  aria-hidden="true"
                  className="absolute bottom-5 w-60 h-60 sm:w-72 sm:h-72 rounded-full border border-[#0055FF]/20 dark:border-blue-400/25 bg-gradient-to-b from-[#0055FF]/10 via-sky-200/15 to-transparent dark:from-[#0055FF]/20 dark:via-blue-900/15 pointer-events-none"
                />

                {/* Seamless Transparent Cutout Portrait */}
                <img
                  src={HERO_CUTOUT_URL}
                  alt={founderName}
                  draggable={false}
                  className="relative z-10 w-64 sm:w-72 md:w-80 h-auto object-contain drop-shadow-[0_20px_35px_rgba(0,85,255,0.22)] select-none pointer-events-none"
                />

                {/* Anchored Nameplate Pill */}
                <div className="relative z-20 -mt-5 whitespace-nowrap rounded-full bg-[#050A1F]/95 backdrop-blur-md text-white text-[11px] font-bold tracking-wider px-4 py-2 shadow-xl border border-blue-500/40 inline-flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>{founderName}</span>
                  <span className="text-blue-400">&middot;</span>
                  <span className="text-blue-300 font-extrabold">
                    {Math.max(projects.length, 10)}+ Proofs
                  </span>
                </div>
              </div>
            </div>

            {/* Right Flying Work Proof Cards Wing */}
            <div className="hidden lg:flex flex-col items-start gap-4 lg:col-span-4 pl-2">
              <span
                style={{ marginLeft: '14px', animationDelay: '0.5s' }}
                className="pf-float-alt inline-flex items-center gap-2 rounded-full bg-white/95 dark:bg-slate-900/90 backdrop-blur border border-slate-200/90 dark:border-slate-700 px-4 py-1.5 text-[10px] font-extrabold tracking-widest text-slate-800 dark:text-slate-200 shadow-md"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>HARASSMENT RESOLUTION</span>
              </span>

              {rightHeroProofs.map((proof, idx) => (
                <button
                  key={proof._id}
                  type="button"
                  onClick={() => setPreviewProof(proof)}
                  style={{
                    marginLeft: idx === 0 ? '24px' : '0px',
                    animationDelay: `${0.4 + idx * 0.9}s`,
                  }}
                  className={`${
                    idx === 0 ? 'pf-proof-orbit-3' : 'pf-proof-orbit-4'
                  } group text-left w-full max-w-[300px] rounded-2xl bg-white/95 dark:bg-[#0D152B]/95 backdrop-blur-md border border-slate-200/90 dark:border-blue-500/30 hover:border-[#0055FF] p-2.5 shadow-xl shadow-blue-950/10 transition-colors flex items-center gap-3 cursor-pointer`}
                >
                  <div className="w-16 h-12 rounded-xl overflow-hidden bg-slate-900 border border-slate-200 dark:border-slate-700 shrink-0">
                    <img
                      src={proof.screenshotUrl}
                      alt={proof.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="inline-flex items-center gap-1 text-[9px] font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="truncate">{proof.category || 'Work Proof'}</span>
                    </div>
                    <p className="text-xs font-extrabold text-slate-900 dark:text-white group-hover:text-[#0055FF] truncate leading-snug mt-0.5">
                      {proof.title}
                    </p>
                    <p className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 mt-0.5">
                      Verified Proof &middot; Click to View
                    </p>
                  </div>
                </button>
              ))}

              <span
                style={{ marginLeft: '16px', animationDelay: '1.3s' }}
                className="pf-float-slow inline-flex items-center gap-2 rounded-full bg-white/95 dark:bg-slate-900/90 backdrop-blur border border-slate-200/90 dark:border-slate-700 px-4 py-1.5 text-[10px] font-extrabold tracking-widest text-slate-800 dark:text-slate-200 shadow-md"
              >
                <span className="w-2 h-2 rounded-full bg-[#0055FF]" />
                <span>WEB PLATFORMS &amp; TOOLS</span>
              </span>
            </div>

            {/* Mobile Gliding Work Proof Stream */}
            {heroProofs.length > 0 && (
              <div className="block lg:hidden mt-4 -mx-4 overflow-hidden py-2">
                <div className="pf-proof-marquee gap-3 px-4">
                  {[...heroProofs, ...heroProofs].map((proof, idx) => (
                    <button
                      key={`${proof._id}-m-${idx}`}
                      type="button"
                      onClick={() => setPreviewProof(proof)}
                      className="text-left w-[250px] shrink-0 rounded-2xl bg-white/95 dark:bg-[#0D152B]/95 backdrop-blur border border-slate-200 dark:border-blue-500/30 p-2 shadow-lg flex items-center gap-2.5"
                    >
                      <div className="w-14 h-10 rounded-xl overflow-hidden bg-slate-900 shrink-0">
                        <img
                          src={proof.screenshotUrl}
                          alt={proof.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="block text-[9px] font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 truncate">
                          {proof.category}
                        </span>
                        <span className="block text-[11px] font-extrabold text-slate-900 dark:text-white truncate">
                          {proof.title}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 2. MISSION / TRUST STRIP */}
      <section className="pf-reveal bg-white dark:bg-[#0B0F19] py-14 sm:py-20 border-b border-slate-200/70 dark:border-slate-800">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#0055FF] mb-3">
            <span className="w-2 h-2 rounded-full bg-[#0055FF]" />
            <span>About My Work</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-snug">
            Practical web development, social media protection, and independent digital media.
          </h2>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-5">
            {[
              'CSE · BGC Trust University',
              '26K+ Facebook Community',
              'DMCA.com Protected Portal',
              'Cloudflare & Railway Cloud',
            ].map((item) => (
              <span
                key={item}
                className="rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-4 py-2 text-xs font-bold text-slate-700 dark:text-slate-300"
              >
                {item}
              </span>
            ))}
          </div>

          {/* Verified Live Stats Strip */}
          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto text-left">
            {[
              { value: '26K+', label: 'Verified Followers', sub: 'facebook.com/h4idoy' },
              {
                value: `${Math.max(projects.length, 5)}+`,
                label: 'Published Case Proofs',
                sub: 'Meta & Web Portfolio',
              },
              {
                value: `${Math.max(latestArticles.length, 1)}+`,
                label: 'News & Reports',
                sub: 'Independent Portal',
              },
              { value: '100%', label: 'DMCA Protected', sub: 'Cloudflare WAF Active' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="pf-card-lift rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-[#111827] p-4 sm:p-5"
              >
                <div className="text-2xl sm:text-3xl font-extrabold text-[#0055FF] tracking-tight">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
                  {stat.label}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  {stat.sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. DEEP MIDNIGHT NAVY STICKY STACKING SERVICE CARDS (#services) */}
      <section id="services" className="bg-[#000422] text-white py-16 sm:py-24 relative">
        <div className="max-w-newspaper mx-auto px-4">
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-blue-400 mb-3">
              <span className="w-2 h-2 rounded-full bg-blue-400" />
              <span>What I Do</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Services &amp; Areas of Work
            </h2>
          </div>

          <div className="space-y-8 pb-6">
            {SERVICES.map((svc, idx) => {
              const Icon = svc.icon;
              return (
                <div
                  key={svc.num}
                  style={{ top: `${72 + idx * 20}px`, zIndex: 10 + idx }}
                  className={`sticky rounded-3xl p-6 sm:p-10 shadow-2xl border border-black/10 transition-all duration-500 hover:shadow-blue-500/25 ${svc.bg}`}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                    <div className="lg:col-span-8">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="text-xs font-extrabold tracking-widest uppercase opacity-60">
                          Service {svc.num}
                        </span>
                        <span className="h-px w-8 bg-current opacity-25" />
                      </div>
                      <h3 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                        {svc.title}
                      </h3>
                      <p className="mt-2 text-sm sm:text-base font-semibold opacity-80">
                        {svc.subtitle}
                      </p>
                      <p className="mt-3 text-sm sm:text-base opacity-80 leading-relaxed max-w-2xl">
                        {svc.desc}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {svc.tags.map((t) => (
                          <span
                            key={t}
                            className="rounded-full bg-white/75 backdrop-blur px-3 py-1 text-xs font-bold text-slate-900"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-between gap-6">
                      <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white/80 shadow-md flex items-center justify-center text-slate-900">
                        <Icon className="w-8 h-8 sm:w-10 sm:h-10" />
                      </div>

                      {svc.external ? (
                        <a
                          href={svc.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-extrabold uppercase tracking-wider shadow-md hover:opacity-90 transition-opacity ${svc.pill}`}
                        >
                          <span>{svc.cta}</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      ) : (
                        <Link
                          href={svc.href}
                          className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-extrabold uppercase tracking-wider shadow-md hover:opacity-90 transition-opacity ${svc.pill}`}
                        >
                          <span>{svc.cta}</span>
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. BENTO GRID: WHY WORK WITH ME */}
      <section className="pf-reveal bg-white dark:bg-[#0B0F19] py-16 sm:py-24 border-b border-slate-200/70 dark:border-slate-800">
        <div className="max-w-newspaper mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#0055FF] mb-2">
                <span className="w-2 h-2 rounded-full bg-[#0055FF]" />
                <span>One Connected Approach</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                Engineering, Protection &amp; Media Under One Name.
              </h2>
            </div>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-full bg-[#0055FF] hover:bg-[#0044CC] text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 self-start transition-colors"
            >
              <span>About Jahedul</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            <div className="pf-card-lift md:col-span-7 rounded-3xl bg-[#F0F6FF] dark:bg-slate-900 border border-blue-100 dark:border-slate-800 p-6 sm:p-8">
              <Zap className="w-8 h-8 text-[#0055FF] mb-4" />
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mb-2">
                Direct Work, Fast Communication
              </h3>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Whether setting up a Next.js site, configuring Cloudflare DNS and DMCA protection,
                or helping resolve a fake Facebook page issue, you work directly with me from start
                to finish.
              </p>
            </div>
            <div className="pf-card-lift md:col-span-5 rounded-3xl bg-[#000422] text-white p-6 sm:p-8 flex flex-col justify-between">
              <Layers className="w-8 h-8 text-blue-400 mb-4" />
              <div>
                <h3 className="text-xl font-extrabold mb-2">Core Stack &amp; Focus</h3>
                <div className="flex flex-wrap gap-2 mt-3">
                  {['Design', 'Development', 'Protection', 'Automation', 'Media', 'Cloud'].map(
                    (s) => (
                      <span
                        key={s}
                        className="rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs font-bold"
                      >
                        {s}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
            <div className="pf-card-lift md:col-span-5 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8">
              <ShieldCheck className="w-8 h-8 text-emerald-600 mb-3" />
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mb-2">
                Security-Hardened Architecture
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Built with strict CSP headers, Cloudflare WAF/Bot Fight Mode, timing-safe auth, and
                magic-byte verified uploads.
              </p>
            </div>
            <div className="pf-card-lift md:col-span-7 rounded-3xl bg-[#F5F3FF] dark:bg-slate-900 border border-violet-100 dark:border-slate-800 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <Globe className="w-8 h-8 text-violet-600 mb-3" />
                <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mb-1.5">
                  Explore Featured Tools &amp; Screenshots
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  Browse my live portfolio of custom tools, web apps, and utilities.
                </p>
              </div>
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-extrabold uppercase tracking-wider px-5 py-3 shrink-0 hover:bg-[#0055FF] dark:hover:bg-[#0055FF] dark:hover:text-white transition-colors"
              >
                <span>Open Portfolio</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. VERIFIED WORK PROOF SHOWCASE (Live from MongoDB /api/portfolio) */}
      {projects.length > 0 && (
        <section
          id="work-proof"
          className="pf-reveal bg-slate-50 dark:bg-[#090D16] py-16 sm:py-24 border-b border-slate-200/70 dark:border-slate-800"
        >
          <div className="max-w-newspaper mx-auto px-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <div className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400 mb-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Verified Work Proof</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                  Real Cases Resolved &amp; Client Proof
                </h2>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                  Official confirmations for fake page removals and online harassment resolution
                  (report IDs masked for client privacy).
                </p>
              </div>
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 dark:border-slate-700 hover:border-[#0055FF] text-slate-900 dark:text-white text-xs font-extrabold uppercase tracking-wider px-5 py-2.5 self-start transition-colors"
              >
                <span>View All Proof ({projects.length})</span>
                <ArrowUpRight className="w-4 h-4 text-[#0055FF]" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.slice(0, 6).map((proj) => (
                <div
                  key={proj._id}
                  onClick={() => proj.screenshotUrl && setPreviewProof(proj)}
                  role={proj.screenshotUrl ? 'button' : undefined}
                  tabIndex={proj.screenshotUrl ? 0 : undefined}
                  onKeyDown={(e) => {
                    if ((e.key === 'Enter' || e.key === ' ') && proj.screenshotUrl) {
                      e.preventDefault();
                      setPreviewProof(proj);
                    }
                  }}
                  className="pf-card-lift group cursor-pointer rounded-2xl overflow-hidden bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 hover:border-[#0055FF] shadow-sm flex flex-col"
                >
                  {proj.screenshotUrl && (
                    <div className="relative aspect-[16/10] bg-slate-900 overflow-hidden">
                      <img
                        src={proj.screenshotUrl}
                        alt={proj.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-emerald-600/95 text-white text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 shadow">
                        <BadgeCheck className="w-3 h-3" />
                        <span>{proj.category}</span>
                      </span>
                      <span className="absolute bottom-2.5 right-2.5 rounded-full bg-black/70 text-white text-[10px] font-bold px-2.5 py-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        Click to Zoom
                      </span>
                    </div>
                  )}
                  <div className="p-5 flex-1 flex flex-col">
                    <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white group-hover:text-[#0055FF] transition-colors leading-snug">
                      {proj.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed flex-1">
                      {proj.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Verified Case Outcomes & Trust Standards */}
            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                {
                  badge: 'Impersonation Resolved',
                  quote:
                    'Fake Facebook pages copying client identity documented and removed permanently through official Meta Community Standards review.',
                  meta: 'Verified Meta Support Confirmation',
                },
                {
                  badge: 'Harassment & IP Removal',
                  quote:
                    'Unauthorized content and targeted online harassment posts removed cleanly with full report ID privacy redaction.',
                  meta: 'Official Intellectual Property Filing',
                },
                {
                  badge: 'Confidential Direct Desk',
                  quote:
                    'Every case inquiry and web project is handled directly by Jahedul Islam Hridoy without third-party middlemen.',
                  meta: 'Direct Contact · jahedulislamhridoy.com',
                },
              ].map((item) => (
                <div
                  key={item.badge}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 shadow-sm"
                >
                  <div className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-1 rounded-full mb-3">
                    <BadgeCheck className="w-3.5 h-3.5" />
                    <span>{item.badge}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <p className="mt-3 text-[11px] font-bold text-slate-500 dark:text-slate-400">
                    {item.meta}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {previewProof && (
            <div
              onClick={() => setPreviewProof(null)}
              className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-4xl w-full rounded-2xl overflow-hidden bg-[#0B0F19] border border-slate-700 shadow-2xl"
              >
                <button
                  type="button"
                  onClick={() => setPreviewProof(null)}
                  aria-label="Close preview"
                  className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/70 hover:bg-[#0055FF] text-white inline-flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
                <img
                  src={previewProof.screenshotUrl}
                  alt={previewProof.title}
                  className="w-full h-auto max-h-[75vh] object-contain bg-[#050B24]"
                />
                <div className="p-5 border-t border-slate-800 text-white">
                  <span className="text-[11px] font-extrabold uppercase tracking-widest text-emerald-400">
                    {previewProof.category}
                  </span>
                  <h3 className="text-lg sm:text-xl font-extrabold mt-1">{previewProof.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">
                    {previewProof.description}
                  </p>
                </div>
              </div>
            </div>
          )}
        </section>
      )}

      {/* 6. THE JOURNAL — LATEST LIVE ARTICLES FROM MONGODB */}
      {journalPosts.length > 0 && (
        <section
          id="journal"
          className="pf-reveal bg-white dark:bg-[#0B0F19] py-16 sm:py-24 border-b border-slate-200/70 dark:border-slate-800"
        >
          <div className="max-w-newspaper mx-auto px-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <div className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#0055FF] mb-2">
                  <span className="w-2 h-2 rounded-full bg-[#0055FF]" />
                  <span>The Journal &amp; News</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                  Latest Reports, Updates &amp; Stories.
                </h2>
              </div>
              <Link
                href="/news"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 dark:border-slate-700 hover:border-[#0055FF] text-slate-900 dark:text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 self-start transition-colors"
              >
                <span>Open Full News Portal</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#0055FF]" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {journalPosts.map((art) => (
                <Link
                  key={art._id}
                  href={`/article/${art.slug}`}
                  className="pf-card-lift group rounded-2xl overflow-hidden bg-slate-50 dark:bg-[#111827] border border-slate-200 dark:border-slate-800 hover:border-[#0055FF] flex flex-col"
                >
                  <div className="aspect-[16/10] bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <NewsImage
                      src={art.featuredImage}
                      alt={art.title}
                      category={art.category}
                      slug={art.slug}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#0055FF]">
                      {art.category}
                    </span>
                    <h3 className="mt-1.5 text-lg font-extrabold text-slate-900 dark:text-white group-hover:text-[#0055FF] transition-colors leading-snug line-clamp-2">
                      {art.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 line-clamp-2 flex-1">
                      {art.excerpt}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#0055FF]">
                      <span>Read Article</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. FAQ ACCORDION ("Questions, Answered.") */}
      <section className="pf-reveal bg-slate-50 dark:bg-[#090D16] py-16 sm:py-24">
        <div className="max-w-newspaper mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#0055FF] mb-2">
                <span className="w-2 h-2 rounded-full bg-[#0055FF]" />
                <span>Quick Answers</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
                Common Questions.
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                Quick answers about my work, portfolio tools, news archive, and how to connect with
                me directly.
              </p>
              <Link
                href="/contact"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#0055FF] hover:bg-[#0044CC] text-white text-xs font-bold uppercase tracking-wider px-6 py-3 transition-colors"
              >
                <span>Ask Directly</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="lg:col-span-7 space-y-3">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left font-bold text-sm sm:text-base text-slate-900 dark:text-white"
                    >
                      <span>{item.q}</span>
                      <span className="w-7 h-7 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0 text-[#0055FF]">
                        {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 8. BOTTOM DARK NAVY CTA BANNER + SCROLLING MARQUEE TICKER */}
      <section className="pf-reveal max-w-newspaper mx-auto px-4 pt-4">
        <div className="rounded-[2rem] bg-[#000422] text-white overflow-hidden shadow-2xl border border-blue-900/40">
          <div className="px-6 py-12 sm:px-12 sm:py-16 text-center max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-2 rounded-full bg-blue-500/15 border border-blue-400/30 px-4 py-1 text-[11px] font-bold uppercase tracking-widest text-blue-300 mb-4">
              Next Step
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Need help with a fake page, harassment case, or website?
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300">
              Send a message directly or reach out on Facebook to discuss your case or project.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#0055FF] hover:bg-[#0044CC] text-white text-xs sm:text-sm font-bold uppercase tracking-wider px-6 py-3.5 transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Talk to Me</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={quickChatUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold uppercase tracking-wider px-6 py-3.5 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{quickChatLabel}</span>
              </a>
              <a
                href={facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs sm:text-sm font-bold uppercase tracking-wider px-6 py-3.5 transition-colors"
              >
                <span>Facebook Profile</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Infinite Scrolling Service Marquee */}
          <div className="border-t border-white/10 bg-[#050C38] py-3.5 overflow-hidden">
            <div className="pf-marquee-track gap-8 text-[11px] font-extrabold uppercase tracking-[0.2em] text-blue-200/80">
              {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
                <span key={`${item}-${i}`} className="inline-flex items-center gap-3 whitespace-nowrap">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0055FF]" />
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Subtle Floating Direct Chat Button (non-overlapping with centered bottom dock) */}
      <a
        href={quickChatUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Direct ${quickChatLabel}`}
        className="fixed bottom-20 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold uppercase tracking-wider px-4 py-3 shadow-xl shadow-emerald-900/30 border border-emerald-400/40 transition-all hover:scale-105"
      >
        <MessageCircle className="w-4 h-4" />
        <span className="hidden sm:inline">{quickChatLabel}</span>
      </a>
    </div>
  );
}
