import Link from 'next/link';
import {
  ArrowUpRight,
  ChevronRight,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { getSettings } from '@/lib/data';
import ContactForm from '@/components/ContactForm';

export const revalidate = 60;

export const metadata = {
  title: 'Contact & Direct Case Desk',
  description:
    'Contact Jahedul Islam Hridoy (জাহিদুল ইসলাম হৃদয়) directly for social media security support, fake page removal, web development, or newsroom inquiries.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    url: 'https://jahedulislamhridoy.com/contact',
  },
};

export default async function ContactPage() {
  const settings = await getSettings();
  const facebookUrl =
    settings?.facebookUrl && settings.facebookUrl !== 'https://facebook.com'
      ? settings.facebookUrl
      : 'https://www.facebook.com/h4idoy';
  const whatsappUrl = (settings?.whatsappUrl || '').trim();
  const telegramUrl = (settings?.telegramUrl || '').trim();
  const phone = (settings?.phone || '').trim();
  const showPhone = Boolean(phone) && !phone.includes('0000000');

  return (
    <div style={{ fontFamily: "'DM Sans', 'Hind Siliguri', system-ui, sans-serif" }}>
      <section className="pf-dot-grid border-b border-slate-200/80 dark:border-slate-800 py-10 sm:py-14">
        <div className="max-w-newspaper mx-auto px-4">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-4"
          >
            <Link href="/" className="hover:text-[#0055FF] font-semibold">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-slate-900 dark:text-slate-100 font-bold">Contact</span>
          </nav>

          <div className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#0055FF] mb-2">
            <span className="w-2 h-2 rounded-full bg-[#0055FF]" />
            <span>Direct Response Desk</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Contact Jahedul Islam Hridoy
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl">
            Reach out directly for fake page or harassment removal guidance, account security
            support, custom web tools, or independent newsroom submissions.
          </p>
        </div>
      </section>

      <div className="max-w-newspaper mx-auto px-4 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-5">
            {/* Instant Direct Chat Box */}
            <div className="rounded-3xl bg-[#000422] text-white p-6 sm:p-7 shadow-xl border border-blue-900/40 space-y-4">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/15 border border-blue-400/30 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-blue-300">
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Fastest Response</span>
              </div>
              <h2 className="text-2xl font-extrabold tracking-tight">Direct Chat Channels</h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Prefer instant messaging? Message directly on Facebook Messenger or connect through
                the official channels below.
              </p>

              <div className="space-y-2.5 pt-1">
                <a
                  href="https://m.me/h4idoy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-between gap-2 rounded-2xl bg-[#0055FF] hover:bg-[#0044CC] text-white text-xs font-extrabold uppercase tracking-wider px-4 py-3.5 transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <MessageCircle className="w-4 h-4" />
                    <span>Message on Messenger</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-between gap-2 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold uppercase tracking-wider px-4 py-3.5 transition-colors"
                  >
                    <span className="inline-flex items-center gap-2">
                      <MessageCircle className="w-4 h-4" />
                      <span>Chat on WhatsApp</span>
                    </span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}

                {telegramUrl && (
                  <a
                    href={telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-between gap-2 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-extrabold uppercase tracking-wider px-4 py-3.5 transition-colors"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Send className="w-4 h-4" />
                      <span>Chat on Telegram</span>
                    </span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}

                <a
                  href={facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-between gap-2 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-bold uppercase tracking-wider px-4 py-3 transition-colors"
                >
                  <span>Official Facebook (26K+)</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Official Contact Info */}
            <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6 space-y-4 shadow-sm">
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                Official Desk Information
              </h2>
              <p className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300">
                <Mail className="w-5 h-5 text-[#0055FF] shrink-0" />
                <a
                  href={`mailto:${settings.email || 'contact@jahedulislamhridoy.com'}`}
                  className="hover:text-[#0055FF] font-semibold underline"
                >
                  {settings.email || 'contact@jahedulislamhridoy.com'}
                </a>
              </p>
              {showPhone && (
                <p className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300">
                  <Phone className="w-5 h-5 text-[#0055FF] shrink-0" />
                  <span>{phone}</span>
                </p>
              )}
              {settings.address && (
                <p className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300">
                  <MapPin className="w-5 h-5 text-[#0055FF] shrink-0 mt-0.5" />
                  <span>{settings.address}</span>
                </p>
              )}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>All case details and client identities are handled confidentially.</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
