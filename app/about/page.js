import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { getSettings } from '@/lib/data';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'About Us',
  description: 'Learn about Jahedul Islam Hridoy Tribune — Voice of the Port City.',
};

export default async function AboutPage() {
  const settings = await getSettings();

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-4">
        <Link href="/" className="hover:text-[var(--accent)] font-medium">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <span className="text-slate-900 dark:text-slate-100 font-semibold">About Us</span>
      </nav>

      <header className="border-b-2 border-slate-900 dark:border-slate-700 pb-4 mb-6">
        <p className="text-xs font-bold uppercase tracking-widest text-[var(--accent)] mb-1">
          {settings.tagline}
        </p>
        <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white">
          About Jahedul Islam Hridoy Tribune
        </h1>
      </header>

      <div className="space-y-5 text-base leading-relaxed text-slate-800 dark:text-slate-200">
        <p>
          <strong>Jahedul Islam Hridoy Tribune</strong> ({settings.domain}) is an independent English-language
          news portal dedicated to rigorous, fair, and timely journalism from Chattogram—Bangladesh&apos;s
          commercial capital and primary maritime gateway—as well as the eleven districts of
          Chattogram Division, national affairs, and international developments.
        </p>
        <p>
          From container movements at Chattogram Port and the Bay Terminal to climate resilience
          along Cox&apos;s Bazar and Saint Martin&apos;s Island, from hillside agriculture in Bandarban and
          Rangamati to campus innovation at the University of Chittagong and CUET, our newsroom
          reports on the people, policies, and ideas shaping southeastern Bangladesh.
        </p>
        <p>
          Our editorial charter is anchored in accuracy, public-interest accountability, and
          respect for diverse voices across coastal and hill communities.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5 border-t border-slate-200 dark:border-slate-800 pt-6">
        <div className="jannah-card border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-5">
          <h2 className="font-serif text-xl font-bold text-slate-900 dark:text-white mb-2">Newsroom &amp; Desk</h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">{settings.editorName}</p>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{settings.address}</p>
        </div>
        <div className="jannah-card border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-5">
          <h2 className="font-serif text-xl font-bold text-slate-900 dark:text-white mb-2">Get in Touch</h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">Email: {settings.email}</p>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">Phone: {settings.phone}</p>
          <Link
            href="/contact"
            className="inline-block mt-3 text-xs font-bold uppercase tracking-wider text-[var(--accent)] hover:underline"
          >
            Contact Newsroom &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}
