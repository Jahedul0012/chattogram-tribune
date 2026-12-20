'use client';

import { useState } from 'react';
import { AlertCircle, CheckCircle2, Send, ShieldCheck } from 'lucide-react';

const SERVICE_TYPES = [
  'Fake Page / Impersonation Removal',
  'Harassment / Copyright Issue',
  'Account Security & Recovery Support',
  'Web / Custom Tool Development',
  'News Tip / Editorial Inquiry',
];

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [refId, setRefId] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    name: '',
    email: '',
    contactHandle: '',
    serviceType: SERVICE_TYPES[0],
    subject: '',
    message: '',
    website: '',
  });

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Could not submit your inquiry. Please try again.');
        return;
      }
      setRefId(String(data.id || '').slice(-8).toUpperCase());
      setSubmitted(true);
    } catch {
      setError('Network error while sending message. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-3xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/50 p-6 sm:p-8 shadow-sm">
        <div className="flex items-center gap-2.5 text-emerald-800 dark:text-emerald-300 font-extrabold text-lg mb-2">
          <CheckCircle2 className="w-6 h-6" />
          <span>Case / Inquiry Received</span>
        </div>
        <p className="text-sm text-emerald-900 dark:text-emerald-200 leading-relaxed">
          Thank you, <strong>{form.name || 'Visitor'}</strong>. Your inquiry under{' '}
          <strong>{form.serviceType}</strong> has been saved securely to Jahedul Islam Hridoy&apos;s
          direct desk.
          {refId ? (
            <>
              {' '}
              Reference ID:{' '}
              <code className="px-1.5 py-0.5 rounded bg-white/80 dark:bg-emerald-900 font-bold">
                #{refId}
              </code>
              .
            </>
          ) : null}
        </p>
        <button
          type="button"
          onClick={() => {
            setForm({
              name: '',
              email: '',
              contactHandle: '',
              serviceType: SERVICE_TYPES[0],
              subject: '',
              message: '',
              website: '',
            });
            setRefId('');
            setSubmitted(false);
          }}
          className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 transition-colors"
        >
          Send Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl space-y-4 border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6 sm:p-8 shadow-sm"
    >
      <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
            Submit a Case or Project Inquiry
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Messages go directly to Jahedul Islam Hridoy&apos;s private admin inbox.
          </p>
        </div>
        <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 px-3 py-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Confidential</span>
        </span>
      </div>

      {error && (
        <div className="flex items-center gap-2 rounded-xl border border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-950/50 text-red-700 dark:text-red-300 text-xs px-3.5 py-2.5">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Anti-spam honeypot */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        value={form.website}
        onChange={(e) => setForm({ ...form, website: e.target.value })}
        className="hidden"
        aria-hidden="true"
      />

      <div>
        <label
          htmlFor="c-service"
          className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5"
        >
          How Can I Help?
        </label>
        <select
          id="c-service"
          value={form.serviceType}
          onChange={(e) => setForm({ ...form, serviceType: e.target.value })}
          className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0055FF]"
        >
          {SERVICE_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="c-name"
            className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5"
          >
            Your Name *
          </label>
          <input
            id="c-name"
            type="text"
            required
            maxLength={120}
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0055FF]"
            placeholder="Full name"
          />
        </div>
        <div>
          <label
            htmlFor="c-email"
            className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5"
          >
            Email Address *
          </label>
          <input
            id="c-email"
            type="email"
            required
            maxLength={160}
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0055FF]"
            placeholder="you@example.com"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="c-handle"
            className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5"
          >
            WhatsApp / Telegram / Facebook (Optional)
          </label>
          <input
            id="c-handle"
            type="text"
            maxLength={160}
            value={form.contactHandle}
            onChange={(e) => setForm({ ...form, contactHandle: e.target.value })}
            className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0055FF]"
            placeholder="Phone, @username, or profile link"
          />
        </div>
        <div>
          <label
            htmlFor="c-subject"
            className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5"
          >
            Subject *
          </label>
          <input
            id="c-subject"
            type="text"
            required
            maxLength={200}
            value={form.subject}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
            className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0055FF]"
            placeholder="Short summary of your case or request"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="c-message"
          className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5"
        >
          Case Details / Message *
        </label>
        <textarea
          id="c-message"
          rows={5}
          required
          maxLength={4000}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0055FF]"
          placeholder="Describe your issue, affected profile/page URL (if applicable), or project requirements..."
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="inline-flex items-center gap-2 rounded-full bg-[#0055FF] hover:bg-[#0044CC] disabled:opacity-60 text-white text-xs font-extrabold uppercase tracking-wider px-6 py-3 shadow-lg shadow-blue-600/20 transition-all"
      >
        <Send className="w-4 h-4" />
        <span>{loading ? 'Sending...' : 'Send Direct Inquiry'}</span>
      </button>
    </form>
  );
}
