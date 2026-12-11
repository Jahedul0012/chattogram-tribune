import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-20 text-center">
      <p className="text-xs font-bold uppercase tracking-widest text-[var(--accent)] mb-2">Error 404</p>
      <h1 className="font-serif text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white mb-4">
        Page Not Found
      </h1>
      <p className="text-slate-600 dark:text-slate-400 mb-8">
        The story or section you are looking for may have been moved or does not exist.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 bg-[var(--accent)] hover:bg-[var(--accent-dark)] text-white text-xs font-bold uppercase tracking-wider px-5 py-3 rounded transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Home</span>
      </Link>
    </div>
  );
}
