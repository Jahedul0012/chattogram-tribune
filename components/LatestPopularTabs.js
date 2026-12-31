'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Flame, Clock } from 'lucide-react';
import { formatRelativeTime } from '@/lib/format';
import NewsImage from './NewsImage';

export default function LatestPopularTabs({ latest = [], popular = [] }) {
  const [activeTab, setActiveTab] = useState('latest');
  const list = activeTab === 'latest' ? latest.slice(0, 5) : popular.slice(0, 5);

  return (
    <div className="jannah-card border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] overflow-hidden">
      <div className="grid grid-cols-2 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/80">
        <button
          type="button"
          onClick={() => setActiveTab('latest')}
          className={`inline-flex items-center justify-center gap-1.5 py-2.5 px-3 text-xs font-bold uppercase tracking-wider transition-colors border-b-2 ${
            activeTab === 'latest'
              ? 'border-[var(--accent)] text-[var(--accent)] bg-white dark:bg-[#111827]'
              : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Clock className="w-3.5 h-3.5" />
          <span>Latest</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('popular')}
          className={`inline-flex items-center justify-center gap-1.5 py-2.5 px-3 text-xs font-bold uppercase tracking-wider transition-colors border-b-2 ${
            activeTab === 'popular'
              ? 'border-[var(--accent)] text-[var(--accent)] bg-white dark:bg-[#111827]'
              : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Flame className="w-3.5 h-3.5" />
          <span>Popular</span>
        </button>
      </div>

      <ol className="divide-y divide-slate-200 dark:divide-slate-800">
        {list.map((article, idx) => (
          <li
            key={article._id}
            className="p-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
          >
            <Link href={`/article/${article.slug}`} prefetch={false} className="flex items-start gap-3 group">
              <div className="relative w-16 h-14 shrink-0 overflow-hidden rounded-sm bg-slate-100 dark:bg-slate-800">
                <NewsImage
                  src={article.featuredImage}
                  alt={article.title}
                  category={article.category}
                  slug={article.slug}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-0 left-0 bg-[var(--accent)] text-white font-serif font-extrabold text-[11px] leading-none px-1.5 py-1">
                  {idx + 1}
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <h4 className="font-serif font-bold text-[14px] leading-snug text-slate-900 dark:text-slate-100 group-hover:text-[var(--accent)] transition-colors line-clamp-2">
                  {article.title}
                </h4>
                <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400 font-sans">
                  {article.district} &middot; {formatRelativeTime(article.publishedAt)}
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
