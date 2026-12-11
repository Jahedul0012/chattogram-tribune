'use client';

import { useState } from 'react';
import { Check, Share2 } from 'lucide-react';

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
        {paragraphs.map((para, idx) => (
          <p key={idx} className={idx === 0 ? 'jannah-dropcap' : ''}>
            {para}
          </p>
        ))}
      </div>
    </div>
  );
}
