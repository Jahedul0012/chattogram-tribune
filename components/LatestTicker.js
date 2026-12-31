import Link from 'next/link';
import { Zap } from 'lucide-react';
import { formatRelativeTime } from '@/lib/format';

export default function LatestTicker({ articles = [] }) {
  if (!articles.length) return null;
  const items = articles.slice(0, 8);

  return (
    <div className="bg-white dark:bg-[#0F172A] border-b border-slate-200 dark:border-slate-800 overflow-hidden">
      <div className="max-w-newspaper mx-auto px-4 flex items-center h-10 gap-3">
        <span className="inline-flex items-center gap-1.5 bg-[var(--accent)] text-white text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-sm shrink-0">
          <Zap className="w-3 h-3 fill-current animate-pulse" />
          <span>Breaking</span>
        </span>
        <div className="overflow-hidden flex-1 relative">
          <div className="ticker-track text-xs sm:text-[13px] font-medium text-slate-800 dark:text-slate-200">
            {[...items, ...items].map((art, i) => (
              <Link
                key={`${art._id}-${i}`}
                href={`/article/${art.slug}`}
                prefetch={false}
                className="hover:text-[var(--accent)] transition-colors inline-flex items-center gap-2"
              >
                <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                  {art.district || 'Port City'}
                </span>
                <span>{art.title}</span>
                <span className="text-[11px] text-slate-400">
                  ({formatRelativeTime(art.publishedAt)})
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
