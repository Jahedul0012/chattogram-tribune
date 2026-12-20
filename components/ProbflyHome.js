'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Minus, Plus, X } from 'lucide-react';
import NewsImage from './NewsImage';

const SERVICES = [
  {
    code: '01',
    area: 'PROTECTION',
    title: 'Fake Page & Impersonation Removal',
    desc: 'Preparing official ownership proof and submitting structured reports to Meta support channels to remove unauthorized pages copying client brands or identities.',
    meta: 'META SUPPORT  /  COMMUNITY STANDARDS  /  BRAND SAFETY',
    href: '/portfolio',
    linkText: 'Inspect resolved cases',
  },
  {
    code: '02',
    area: 'SECURITY',
    title: 'Online Harassment & Rights Resolution',
    desc: 'Helping individuals and creators document abusive reposts, navigate official intellectual property and harassment channels, and secure compromised social accounts.',
    meta: 'ACCOUNT RECOVERY  /  HARASSMENT RESPONSE  /  2FA HARDENING',
    href: '/contact',
    linkText: 'Request assistance',
  },
  {
    code: '03',
    area: 'ENGINEERING',
    title: 'Web Platforms & Custom Tools',
    desc: 'Building fast Next.js and MongoDB web applications, custom admin dashboards, productivity utilities like Auto State Maker, and Cloudflare-hardened deployments.',
    meta: 'NEXT.JS  /  MONGODB  /  CLOUDFLARE WAF  /  AUTOMATION',
    href: '/portfolio',
    linkText: 'View portfolio archive',
  },
  {
    code: '04',
    area: 'RIGHTS',
    title: 'DMCA & Content Ownership Systems',
    desc: 'Setting up canonical publishing proof, structured NewsArticle metadata, watermarking, hotlink shields, and formal DMCA documentation for publishers.',
    meta: 'DMCA COMPLIANCE  /  CANONICAL PROOF  /  HOTLINK SHIELD',
    href: '/dmca',
    linkText: 'Read DMCA protocol',
  },
  {
    code: '05',
    area: 'MEDIA',
    title: 'Independent News & Digital Publishing',
    desc: 'Operating an independent news portal covering national affairs, trade, technology, and regional stories with video reporting and verified archives.',
    meta: 'ORIGINAL REPORTING  /  VIDEO DISPATCHES  /  E-PAPER',
    href: '/news',
    linkText: 'Enter News Portal',
  },
  {
    code: '06',
    area: 'CREATIVE',
    title: 'Digital Creation & Audience Strategy',
    desc: 'Growing an active 26K+ community on Facebook through short-form video, editorial storytelling, and consistent personal brand presentation.',
    meta: '26K+ FOLLOWERS  /  SHORT-FORM MEDIA  /  IDENTITY',
    href: 'https://www.facebook.com/h4idoy',
    external: true,
    linkText: 'Visit official Facebook',
  },
];

const FAQS = [
  {
    code: 'Q.01',
    q: 'What kind of cases and projects does Jahedul Islam Hridoy handle?',
    a: 'I handle fake Facebook page removal guidance, online harassment and unauthorized content reporting via official Meta channels, account security hardening, and full-stack Next.js web projects.',
  },
  {
    code: 'Q.02',
    q: 'Are the Work Proof screenshots on this website genuine?',
    a: 'Yes. Every case card displays real Meta Support Inbox and intellectual property resolution confirmations, with client report IDs redacted strictly for privacy.',
  },
  {
    code: 'Q.03',
    q: 'Where is the full independent News Portal located?',
    a: 'The complete newsroom with category archives, video stories, and E-Paper lives at /news, kept cleanly separated from my personal portfolio and security dossier.',
  },
  {
    code: 'Q.04',
    q: 'How can I reach out regarding an urgent fake page or web project?',
    a: 'Use the Contact page (/contact) or message directly through my official Facebook profile (facebook.com/h4idoy) with full details.',
  },
];

export default function ProbflyHome({ settings = {}, latestArticles = [], projects = [] }) {
  const [openFaq, setOpenFaq] = useState(0);
  const [previewProof, setPreviewProof] = useState(null);

  const founderName = settings?.founderName || 'Jahedul Islam Hridoy';
  const founderAvatar = (settings?.founderAvatar || '').trim();
  const facebookUrl =
    settings?.facebookUrl && settings.facebookUrl !== 'https://facebook.com'
      ? settings.facebookUrl
      : 'https://www.facebook.com/h4idoy';

  const journalPosts = (latestArticles || []).slice(0, 6);

  return (
    <div className="bg-[#F6F4EF] dark:bg-[#0C0C0E] text-[#111111] dark:text-[#F4F3EF]">
      {/* SECTION 00 // ASYMMETRIC EDITORIAL HERO */}
      <section className="border-b-2 border-zinc-900 dark:border-zinc-700">
        <div className="max-w-newspaper mx-auto px-4 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Asymmetric Editorial Typography */}
            <div className="lg:col-span-7">
              <div className="font-mono-ed text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B91C1C] pb-3 border-b border-zinc-900 dark:border-zinc-700 inline-block mb-6">
                00 — OFFICIAL DOSSIER &amp; PUBLISHER DESK
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[62px] font-bold tracking-[-0.02em] leading-[1.06] text-[#111111] dark:text-[#F4F3EF]">
                Digital Security, Web Engineering &amp; Independent Reporting.
              </h1>

              <p className="mt-5 text-base sm:text-lg text-zinc-700 dark:text-zinc-300 leading-relaxed max-w-2xl">
                Official hub of{' '}
                <strong className="text-[#111111] dark:text-white">{founderName}</strong>{' '}
                <span
                  style={{ fontFamily: "'Noto Serif Bengali', 'Hind Siliguri', serif" }}
                  className="font-bold tracking-normal text-[#B91C1C]"
                >
                  (জাহিদুল ইসলাম হৃদয়)
                </span>{' '}
                — CSE student at BGC Trust University Bangladesh, digital creator (26K+ followers),
                and founder of an independent newsroom focused on brand safety, web tools, and
                public-interest stories.
              </p>

              {/* Single-Line Typographic Index (Replaces Scattered Pills) */}
              <div className="mt-7 py-3.5 border-y border-zinc-400/70 dark:border-zinc-800 font-mono-ed text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-zinc-800 dark:text-zinc-300 leading-relaxed">
                ACCOUNT RECOVERY <span className="text-[#B91C1C] mx-1.5">/</span> FAKE PAGE REMOVAL{' '}
                <span className="text-[#B91C1C] mx-1.5">/</span> DMCA SECURITY{' '}
                <span className="text-[#B91C1C] mx-1.5">/</span> WEB PLATFORMS{' '}
                <span className="text-[#B91C1C] mx-1.5">/</span> NEWSROOM
              </div>

              {/* Sharp Rectangular CTA Buttons & Underlined Editorial Links */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="bg-[#111111] dark:bg-[#F4F3EF] text-[#F6F4EF] dark:text-[#111111] hover:bg-[#B91C1C] dark:hover:bg-[#B91C1C] dark:hover:text-white border border-[#111111] dark:border-[#F4F3EF] font-mono-ed text-xs font-bold uppercase tracking-[0.16em] px-6 py-3.5 transition-colors"
                >
                  Contact Directly
                </Link>
                <Link
                  href="/portfolio"
                  className="bg-transparent text-[#111111] dark:text-[#F4F3EF] hover:bg-[#111111] hover:text-white dark:hover:bg-[#F4F3EF] dark:hover:text-[#111111] border border-zinc-900 dark:border-zinc-400 font-mono-ed text-xs font-bold uppercase tracking-[0.16em] px-6 py-3.5 transition-colors"
                >
                  View Work Proof
                </Link>
                <Link
                  href="/news"
                  className="font-mono-ed text-xs font-bold uppercase tracking-[0.14em] text-[#B91C1C] underline underline-offset-4 hover:text-[#111111] dark:hover:text-white px-2 py-2 transition-colors"
                >
                  Open News Portal
                </Link>
              </div>
            </div>

            {/* Right Column: Sharp-Framed Editorial Portrait + Dossier Metadata */}
            <div className="lg:col-span-5">
              <figure className="border border-zinc-900 dark:border-zinc-700 bg-white dark:bg-[#141417] p-3 shadow-[6px_6px_0px_#111111] dark:shadow-[6px_6px_0px_#B91C1C]">
                <div className="aspect-[4/4] w-full overflow-hidden bg-zinc-900 border border-zinc-300 dark:border-zinc-800">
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
                <figcaption className="mt-3 pt-2.5 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-2 font-mono-ed text-[10px] uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                  <span>FIG. 01 // {founderName}</span>
                  <a
                    href={facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#B91C1C] font-bold underline underline-offset-2"
                  >
                    26K+ ON FACEBOOK
                  </a>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 01 // SERVICES & CAPABILITIES (SHARP 1PX EDITORIAL GRID) */}
      <section id="services" className="border-b-2 border-zinc-900 dark:border-zinc-700 py-14 sm:py-20">
        <div className="max-w-newspaper mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-zinc-900 dark:border-zinc-700 pb-4 mb-10">
            <div>
              <p className="font-mono-ed text-[11px] font-bold uppercase tracking-[0.2em] text-[#B91C1C] mb-1.5">
                SECTION // 01 — SERVICES
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight">
                Practice Areas &amp; Technical Work
              </h2>
            </div>
            <p className="font-mono-ed text-xs uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
              DIRECT EXECUTION · NO INTERMEDIARIES
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES.map((svc) => (
              <div
                key={svc.code}
                className="ed-card border border-zinc-900 dark:border-zinc-700 bg-white dark:bg-[#141417] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-3 mb-4 font-mono-ed text-[11px] font-bold uppercase tracking-widest">
                    <span className="text-[#B91C1C]">NO. {svc.code}</span>
                    <span className="text-zinc-500 dark:text-zinc-400">{svc.area}</span>
                  </div>
                  <h3 className="font-serif text-2xl font-bold leading-snug text-[#111111] dark:text-[#F4F3EF]">
                    {svc.title}
                  </h3>
                  <p className="mt-3 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                    {svc.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-zinc-200 dark:border-zinc-800">
                  <p className="font-mono-ed text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-3">
                    {svc.meta}
                  </p>
                  {svc.external ? (
                    <a
                      href={svc.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono-ed text-xs font-bold uppercase tracking-wider text-[#111111] dark:text-white underline decoration-[#B91C1C] decoration-2 underline-offset-4 hover:text-[#B91C1C] transition-colors"
                    >
                      {svc.linkText}
                    </a>
                  ) : (
                    <Link
                      href={svc.href}
                      className="font-mono-ed text-xs font-bold uppercase tracking-wider text-[#111111] dark:text-white underline decoration-[#B91C1C] decoration-2 underline-offset-4 hover:text-[#B91C1C] transition-colors"
                    >
                      {svc.linkText}
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 02 // VERIFIED WORK PROOF ARCHIVE */}
      {projects.length > 0 && (
        <section
          id="work-proof"
          className="border-b-2 border-zinc-900 dark:border-zinc-700 bg-[#ECE9E1]/60 dark:bg-[#101013] py-14 sm:py-20"
        >
          <div className="max-w-newspaper mx-auto px-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-zinc-900 dark:border-zinc-700 pb-4 mb-10">
              <div>
                <p className="font-mono-ed text-[11px] font-bold uppercase tracking-[0.2em] text-[#B91C1C] mb-1.5">
                  SECTION // 02 — VERIFIED RECORDS
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight">
                  Resolved Cases &amp; Work Proof
                </h2>
                <p className="mt-1.5 text-sm text-zinc-700 dark:text-zinc-400">
                  Confirmed platform actions on fake pages and online harassment. Reference IDs are
                  masked for client privacy.
                </p>
              </div>
              <Link
                href="/portfolio"
                className="font-mono-ed text-xs font-bold uppercase tracking-[0.14em] text-[#111111] dark:text-white underline decoration-[#B91C1C] decoration-2 underline-offset-4 hover:text-[#B91C1C] shrink-0"
              >
                Full Archive ({projects.length})
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.slice(0, 6).map((proj, index) => (
                <article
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
                  className="ed-card cursor-pointer border border-zinc-900 dark:border-zinc-700 bg-white dark:bg-[#141417] flex flex-col"
                >
                  <div className="px-4 py-2.5 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between font-mono-ed text-[10px] font-bold uppercase tracking-widest">
                    <span className="text-[#B91C1C]">CASE 0{index + 1}</span>
                    <span className="text-zinc-600 dark:text-zinc-400">{proj.category}</span>
                  </div>

                  {proj.screenshotUrl && (
                    <div className="relative aspect-[16/10] bg-zinc-950 overflow-hidden border-b border-zinc-900 dark:border-zinc-700">
                      <img
                        src={proj.screenshotUrl}
                        alt={proj.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  <div className="p-5 flex-1 flex flex-col">
                    <h3 className="font-serif text-xl font-bold leading-snug text-[#111111] dark:text-[#F4F3EF]">
                      {proj.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed flex-1">
                      {proj.description}
                    </p>
                    <p className="mt-4 pt-3 border-t border-zinc-200 dark:border-zinc-800 font-mono-ed text-[10px] uppercase tracking-widest text-zinc-500">
                      CLICK TO INSPECT PROOF
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Sharp Lightbox Modal */}
          {previewProof && (
            <div
              onClick={() => setPreviewProof(null)}
              className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-4xl w-full border-2 border-zinc-100 bg-[#111111] text-white"
              >
                <div className="px-4 py-3 border-b border-zinc-800 flex items-center justify-between font-mono-ed text-xs uppercase tracking-wider">
                  <span className="text-[#EF4444] font-bold">{previewProof.category}</span>
                  <button
                    type="button"
                    onClick={() => setPreviewProof(null)}
                    aria-label="Close preview"
                    className="border border-zinc-600 hover:border-white p-1 text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <img
                  src={previewProof.screenshotUrl}
                  alt={previewProof.title}
                  className="w-full h-auto max-h-[72vh] object-contain bg-black"
                />
                <div className="p-5 border-t border-zinc-800">
                  <h3 className="font-serif text-xl font-bold">{previewProof.title}</h3>
                  <p className="mt-1.5 text-sm text-zinc-300 leading-relaxed">
                    {previewProof.description}
                  </p>
                </div>
              </div>
            </div>
          )}
        </section>
      )}

      {/* SECTION 03 // LATEST NEWSROOM DISPATCHES */}
      {journalPosts.length > 0 && (
        <section id="journal" className="border-b-2 border-zinc-900 dark:border-zinc-700 py-14 sm:py-20">
          <div className="max-w-newspaper mx-auto px-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-zinc-900 dark:border-zinc-700 pb-4 mb-10">
              <div>
                <p className="font-mono-ed text-[11px] font-bold uppercase tracking-[0.2em] text-[#B91C1C] mb-1.5">
                  SECTION // 03 — NEWSROOM DISPATCHES
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight">
                  Latest Published Reports
                </h2>
              </div>
              <Link
                href="/news"
                className="font-mono-ed text-xs font-bold uppercase tracking-[0.14em] text-[#111111] dark:text-white underline decoration-[#B91C1C] decoration-2 underline-offset-4 hover:text-[#B91C1C]"
              >
                Enter Full News Portal
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {journalPosts.map((art) => (
                <Link
                  key={art._id}
                  href={`/article/${art.slug}`}
                  className="ed-card group border border-zinc-900 dark:border-zinc-700 bg-white dark:bg-[#141417] flex flex-col"
                >
                  <div className="aspect-[16/10] bg-zinc-200 dark:bg-zinc-900 overflow-hidden border-b border-zinc-900 dark:border-zinc-700">
                    <NewsImage
                      src={art.featuredImage}
                      alt={art.title}
                      category={art.category}
                      slug={art.slug}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <span className="font-mono-ed text-[10px] font-bold uppercase tracking-[0.18em] text-[#B91C1C]">
                      {art.category}
                    </span>
                    <h3 className="mt-1.5 font-serif text-xl font-bold leading-snug text-[#111111] dark:text-[#F4F3EF] group-hover:text-[#B91C1C] transition-colors line-clamp-2">
                      {art.title}
                    </h3>
                    <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2 flex-1">
                      {art.excerpt}
                    </p>
                    <span className="mt-4 font-mono-ed text-[11px] font-bold uppercase tracking-wider underline underline-offset-4 text-zinc-900 dark:text-zinc-200 group-hover:text-[#B91C1C]">
                      Read Dispatch
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SECTION 04 // FAQ LEDGER */}
      <section className="border-b-2 border-zinc-900 dark:border-zinc-700 py-14 sm:py-20">
        <div className="max-w-newspaper mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4">
              <p className="font-mono-ed text-[11px] font-bold uppercase tracking-[0.2em] text-[#B91C1C] mb-1.5">
                SECTION // 04 — FAQ
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
                Protocol &amp; Common Questions
              </h2>
              <p className="mt-3 text-sm text-zinc-700 dark:text-zinc-400 leading-relaxed">
                Straight answers about verified work proof, newsroom structure, and direct contact.
              </p>
            </div>

            <div className="lg:col-span-8 border-t border-zinc-900 dark:border-zinc-700 divide-y divide-zinc-900 dark:divide-zinc-700">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.code}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="w-full flex items-center justify-between gap-4 py-4 text-left"
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="font-mono-ed text-xs font-bold text-[#B91C1C] shrink-0">
                          {item.code}
                        </span>
                        <span className="font-serif text-lg sm:text-xl font-bold text-[#111111] dark:text-[#F4F3EF]">
                          {item.q}
                        </span>
                      </span>
                      <span className="border border-zinc-900 dark:border-zinc-600 p-1 shrink-0">
                        {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="pb-5 pl-11 text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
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

      {/* SECTION 05 // SHARP MONOCHROME DIRECT CONTACT BLOCK */}
      <section className="max-w-newspaper mx-auto px-4 pt-14">
        <div className="border-2 border-zinc-900 dark:border-zinc-700 bg-[#111111] text-[#F6F4EF] p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <p className="font-mono-ed text-[11px] font-bold uppercase tracking-[0.2em] text-[#EF4444] mb-2">
              SECTION // 05 — DIRECT DESK
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold leading-tight text-white">
              Need help resolving a fake page, harassment report, or building a web platform?
            </h2>
            <p className="mt-3 text-sm sm:text-base text-zinc-300">
              Send your details directly through the contact desk or connect via official Facebook.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link
              href="/contact"
              className="bg-[#B91C1C] hover:bg-[#991B1B] text-white font-mono-ed text-xs font-bold uppercase tracking-[0.16em] px-6 py-3.5 border border-[#B91C1C] transition-colors"
            >
              Open Contact Desk
            </Link>
            <a
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-transparent hover:bg-white hover:text-[#111111] text-white font-mono-ed text-xs font-bold uppercase tracking-[0.16em] px-6 py-3.5 border border-zinc-400 transition-colors"
            >
              Official Facebook
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
