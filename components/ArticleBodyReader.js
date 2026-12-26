'use client';

import { useState } from 'react';
import { Check, Download, ExternalLink, Share2, ShieldCheck } from 'lucide-react';

const DOWNLOAD_BLOCK_RE = /^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/;
const INLINE_TOKEN_RE = /(\[[^\]]+\]\(https?:\/\/[^\s)]+\)|https?:\/\/[^\s<>()]+)/g;

function isDirectDownloadUrl(label = '', url = '') {
  const l = label.toLowerCase();
  const u = url.toLowerCase();
  return (
    u.includes('export=download') ||
    u.endsWith('.zip') ||
    u.endsWith('.crx') ||
    u.endsWith('.apk') ||
    l.includes('download') ||
    l.includes('ডাউনলোড')
  );
}

function renderInlineLinks(text) {
  const parts = String(text || '').split(INLINE_TOKEN_RE);
  return parts.map((part, i) => {
    if (!part) return null;
    const mdMatch = part.match(DOWNLOAD_BLOCK_RE);
    if (mdMatch) {
      const [, label, href] = mdMatch;
      return (
        <a
          key={i}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[var(--accent)] font-semibold underline underline-offset-2 hover:opacity-80 break-words"
        >
          {label}
        </a>
      );
    }
    if (/^https?:\/\//i.test(part)) {
      const cleanHref = part.replace(/[.,;!?)]+$/, '');
      const trailing = part.slice(cleanHref.length);
      return (
        <span key={i}>
          <a
            href={cleanHref}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--accent)] font-semibold underline underline-offset-2 hover:opacity-80 break-all"
          >
            {cleanHref}
          </a>
          {trailing}
        </span>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

export default function ArticleBodyReader({ paragraphs = [] }) {
  const [fontScale, setFontScale] = useState('base');
  const [copied, setCopied] = useState(false);

  const sizeClass =
    fontScale === 'sm'
      ? 'text-[15px] leading-[1.75]'
      : fontScale === 'lg'
      ? 'text-[19px] leading-[1.88]'
      : 'text-[17px] leading-[1.82]';

  async function handleCopyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 py-2.5 px-3.5 rounded border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70">
        <div className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300">
          <span className="font-semibold uppercase tracking-wider text-[10px] text-slate-500 mr-1">
            Text Size:
          </span>
          {[
            { id: 'sm', label: 'A-' },
            { id: 'base', label: 'A' },
            { id: 'lg', label: 'A+' },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setFontScale(opt.id)}
              className={`px-2 py-0.5 rounded text-xs font-bold transition-colors ${
                fontScale === opt.id
                  ? 'bg-[var(--accent)] text-white'
                  : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-[var(--accent)]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={handleCopyLink}
          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Share2 className="w-3.5 h-3.5" />}
          <span>{copied ? 'Link Copied' : 'Share Story'}</span>
        </button>
      </div>

      <div className={`space-y-5 text-slate-800 dark:text-slate-200 font-sans ${sizeClass}`}>
        {paragraphs.map((para, idx) => {
          const trimmed = String(para || '').trim();
          const blockMatch = trimmed.match(DOWNLOAD_BLOCK_RE);
          if (blockMatch && isDirectDownloadUrl(blockMatch[1], blockMatch[2])) {
            const [, label, href] = blockMatch;
            return (
              <div
                key={idx}
                className="my-6 rounded-xl border-2 border-blue-500/30 bg-gradient-to-br from-blue-50 via-white to-sky-50 dark:from-slate-900 dark:via-[#0f172a] dark:to-blue-950/40 p-5 sm:p-6 shadow-md"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-widest text-blue-600 dark:text-sky-400">
                      <ShieldCheck className="w-4 h-4" />
                      <span>Direct Verified Download</span>
                    </div>
                    <p className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white leading-snug">
                      {label}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      Click the button to start downloading immediately from Google Drive.
                    </p>
                  </div>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    download
                    className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white font-extrabold text-sm sm:text-base px-6 py-3.5 shadow-lg shadow-blue-600/30 transition-all shrink-0 no-underline"
                  >
                    <Download className="w-5 h-5" />
                    <span>Download Now</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                  </a>
                </div>
              </div>
            );
          }

          if (trimmed.startsWith('## ')) {
            return (
              <h2
                key={idx}
                className="font-serif text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white pt-2"
              >
                {trimmed.slice(3)}
              </h2>
            );
          }

          const lines = trimmed.split('\n');
          if (lines.length > 1) {
            return (
              <p key={idx} className="whitespace-pre-line">
                {renderInlineLinks(trimmed)}
              </p>
            );
          }

          return (
            <p key={idx} className={idx === 0 ? 'jannah-dropcap' : ''}>
              {renderInlineLinks(trimmed)}
            </p>
          );
        })}
      </div>
    </div>
  );
}
