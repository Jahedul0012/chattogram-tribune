'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { MapPin, Search } from 'lucide-react';
import { DISTRICTS } from '@/lib/demo';

const QUICK_DISTRICTS = ['Chattogram', "Cox's Bazar", 'Bandarban', 'Rangamati', 'Cumilla', 'Feni'];

export default function AreaNewsWidget() {
  const router = useRouter();
  const [district, setDistrict] = useState('Chattogram');

  function handleSubmit(e) {
    e.preventDefault();
    router.push(`/search?district=${encodeURIComponent(district)}`);
  }

  return (
    <section
      aria-label="News in Your Area"
      className="my-8 jannah-card border border-slate-200 dark:border-slate-800 bg-gradient-to-r from-slate-900 via-[#0F172A] to-slate-900 text-white px-5 sm:px-7 py-6 shadow-sm"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="flex items-start sm:items-center gap-3.5">
          <div className="w-11 h-11 rounded-full bg-[var(--accent)] text-white flex items-center justify-center shrink-0 shadow-md">
            <MapPin className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--accent)] mb-0.5">
              Regional Bureau
            </p>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-white leading-tight">
              News in Your Area
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
              Browse local dispatches across all 11 districts of Chattogram Division.
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full lg:w-auto"
        >
          <label htmlFor="area-district-select" className="sr-only">
            Select District
          </label>
          <select
            id="area-district-select"
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
            className="border border-slate-700 bg-slate-800/90 rounded px-3.5 py-2.5 text-sm font-medium text-white focus:outline-none focus:border-[var(--accent)] sm:min-w-[220px]"
          >
            {DISTRICTS.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 bg-[var(--accent)] hover:bg-[var(--accent-dark)] text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded transition-colors shrink-0"
          >
            <Search className="w-4 h-4" />
            <span>Explore</span>
          </button>
        </form>
      </div>

      <div className="mt-4 pt-3.5 border-t border-slate-800 flex flex-wrap items-center gap-2">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mr-1">
          Quick Desks:
        </span>
        {QUICK_DISTRICTS.map((d) => (
          <Link
            key={d}
            href={`/search?district=${encodeURIComponent(d)}`}
            prefetch={false}
            className="text-xs font-medium px-2.5 py-1 rounded bg-slate-800/80 text-slate-200 hover:bg-[var(--accent)] hover:text-white transition-colors"
          >
            {d}
          </Link>
        ))}
      </div>
    </section>
  );
}
