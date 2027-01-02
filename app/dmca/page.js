import Link from 'next/link';
import { ChevronRight, ExternalLink, FileWarning, ShieldCheck } from 'lucide-react';
import { getSettings } from '@/lib/data';

export const revalidate = 60;

export const metadata = {
  title: 'Copyright & DMCA Protection Policy',
  description:
    'Official copyright ownership, anti-plagiarism notice, and DMCA takedown procedure for Jahedul Islam Hridoy Tribune.',
  alternates: {
    canonical: '/dmca',
  },
  openGraph: {
    url: 'https://jahedulislamhridoy.com/dmca',
  },
};

export default async function DmcaPage() {
  const settings = await getSettings();
  const domain = settings?.domain || 'jahedulislamhridoy.com';
  const siteName = settings?.siteName || 'Jahedul Islam Hridoy Tribune';
  const email = settings?.email || 'contact@jahedulislamhridoy.com';
  const year = new Date().getFullYear();

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-4">
        <Link href="/" className="hover:text-[var(--accent)] font-medium">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <span className="text-slate-900 dark:text-slate-100 font-semibold">Copyright &amp; DMCA</span>
      </nav>

      <header className="border-b-2 border-slate-900 dark:border-slate-700 pb-4 mb-6">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[var(--accent)] mb-1">
          <ShieldCheck className="w-4 h-4" />
          <span>Intellectual Property Protection</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white">
          Copyright &amp; DMCA Policy
        </h1>
      </header>

      <div className="space-y-6 text-sm sm:text-base leading-relaxed text-slate-800 dark:text-slate-200">
        <section className="jannah-card border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6">
          <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-white mb-2">
            Original Content Ownership Notice
          </h2>
          <p>
            All articles, investigative reports, headlines, graphics, and original photography published on{' '}
            <strong>{siteName}</strong> (<code>https://{domain}</code>) are the exclusive intellectual
            property of <strong>{siteName}</strong> (&copy; {year}), protected under the Bangladesh
            Copyright Act and international Digital Millennium Copyright Act (DMCA) standards.
          </p>
          <p className="mt-3">
            Every article published on this portal embeds canonical ownership metadata,{' '}
            <code>NewsArticle</code> structured schema, and exact publication timestamps to establish
            verifiable first-publication authorship with search engines and social platforms.
          </p>
        </section>

        <section className="jannah-card border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6">
          <div className="flex items-center gap-2 mb-2">
            <FileWarning className="w-5 h-5 text-[var(--accent)]" />
            <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
              Zero Tolerance for Unauthorized Copying
            </h2>
          </div>
          <p>
            Reproducing, scraping, republishing, or reposting full articles or photos from{' '}
            <code>{domain}</code> on websites, Facebook pages, YouTube channels, or other platforms
            without prior written permission is strictly prohibited. Brief quotations (up to 50 words)
            must include a clickable canonical backlink to the original report.
          </p>
          <p className="mt-3">
            If we detect unauthorized copies of our reporting, we file immediate DMCA takedown requests
            with Google Search, Meta (Facebook/Instagram), YouTube, and the infringing website&apos;s
            hosting provider.
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href="https://reportcontent.google.com/forms/dmca_search"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-[var(--accent)] hover:bg-[var(--accent-dark)] text-white text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded transition-colors"
            >
              <span>Google DMCA Takedown</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://www.facebook.com/help/contact/copyrightform"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-slate-900 dark:bg-slate-800 hover:bg-[var(--accent)] text-white text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded transition-colors"
            >
              <span>Facebook Copyright Form</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </section>

        <section className="jannah-card border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6">
          <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-white mb-2">
            Contact Copyright &amp; Legal Desk
          </h2>
          <p>
            For syndication licensing, content permissions, or DMCA notices, contact our editorial legal
            desk directly:
          </p>
          <ul className="mt-3 space-y-1 text-sm text-slate-600 dark:text-slate-300">
            <li>
              <strong>Publisher:</strong> {settings?.editorName}
            </li>
            <li>
              <strong>Official Domain:</strong> https://{domain}
            </li>
            <li>
              <strong>Email:</strong>{' '}
              <a href={`mailto:${email}`} className="text-[var(--accent)] hover:underline">
                {email}
              </a>
            </li>
            <li>
              <strong>Office:</strong> {settings?.address}
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}
