import Link from 'next/link';
import { ChevronRight, Mail, MapPin, Phone } from 'lucide-react';
import { getSettings } from '@/lib/data';
import ContactForm from '@/components/ContactForm';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Contact Us',
  description: 'Contact the Jahedul Islam Hridoy Tribune newsroom, editorial desk, or advertising team.',
};

export default async function ContactPage() {
  const settings = await getSettings();

  return (
    <div className="max-w-newspaper mx-auto px-4 py-8">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-4">
        <Link href="/" className="hover:text-[var(--accent)] font-medium">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <span className="text-slate-900 dark:text-slate-100 font-semibold">Contact</span>
      </nav>

      <header className="border-b-2 border-slate-900 dark:border-slate-700 pb-4 mb-8">
        <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white">
          Contact Jahedul Islam Hridoy Tribune
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400">
          Send a news tip, letter to the editor, correction request, or commercial inquiry.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-5">
          <div className="jannah-card border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6 space-y-4">
            <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-white">Newsroom Office</h2>
            <p className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300">
              <MapPin className="w-5 h-5 text-[var(--accent)] shrink-0 mt-0.5" />
              <span>{settings.address}</span>
            </p>
            <p className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300">
              <Phone className="w-5 h-5 text-[var(--accent)] shrink-0" />
              <span>{settings.phone}</span>
            </p>
            <p className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300">
              <Mail className="w-5 h-5 text-[var(--accent)] shrink-0" />
              <a href={`mailto:${settings.email}`} className="hover:text-[var(--accent)] underline">
                {settings.email}
              </a>
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
