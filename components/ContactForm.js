'use client';

import { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="jannah-card border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/50 p-6 rounded">
        <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300 font-bold mb-2">
          <CheckCircle2 className="w-5 h-5" />
          <span>Message Received</span>
        </div>
        <p className="text-sm text-emerald-900 dark:text-emerald-200">
          Thank you, <strong>{form.name || 'Reader'}</strong>. Your message to the Jahedul Islam
          Hridoy Tribune newsroom has been recorded. Our desk will review it shortly.
        </p>
        <button
          type="button"
          onClick={() => {
            setForm({ name: '', email: '', subject: '', message: '' });
            setSubmitted(false);
          }}
          className="mt-4 text-xs font-bold uppercase tracking-wider text-[var(--accent)] hover:underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="jannah-card space-y-4 border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="c-name" className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
            Your Name
          </label>
          <input
            id="c-name"
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded px-3 py-2 text-sm focus:outline-none focus:border-[var(--accent)]"
            placeholder="Full name"
          />
        </div>
        <div>
          <label htmlFor="c-email" className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
            Email Address
          </label>
          <input
            id="c-email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded px-3 py-2 text-sm focus:outline-none focus:border-[var(--accent)]"
            placeholder="you@example.com"
          />
        </div>
      </div>

      <div>
        <label htmlFor="c-subject" className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
          Subject
        </label>
        <input
          id="c-subject"
          type="text"
          required
          value={form.subject}
          onChange={(e) => setForm({ ...form, subject: e.target.value })}
          className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded px-3 py-2 text-sm focus:outline-none focus:border-[var(--accent)]"
          placeholder="News tip, letter to the editor, or advertising inquiry"
        />
      </div>

      <div>
        <label htmlFor="c-message" className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
          Message
        </label>
        <textarea
          id="c-message"
          rows={5}
          required
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded px-3 py-2 text-sm focus:outline-none focus:border-[var(--accent)]"
          placeholder="Write your message to the newsroom..."
        />
      </div>

      <button
        type="submit"
        className="inline-flex items-center gap-2 bg-[var(--accent)] hover:bg-[var(--accent-dark)] text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded transition-colors"
      >
        <Send className="w-4 h-4" />
        <span>Send Message</span>
      </button>
    </form>
  );
}
