'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BadgeCheck,
  Code2,
  Cpu,
  FolderGit2,
  Globe,
  ShieldCheck,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';

const BUILT_TOOLS = [
  {
    id: 'tool-portal',
    title: 'Jahedul Islam Hridoy — Official Platform & News Engine',
    category: 'My Tools & Projects',
    description:
      'Custom full-stack Next.js + MongoDB publishing platform with DMCA protection, video streaming, admin studio, Cloudflare WAF security, and live work proof archive.',
    techStack: 'Next.js 14, MongoDB, Tailwind CSS, Cloudflare WAF, Railway',
    liveUrl: 'https://jahedulislamhridoy.com',
  },
  {
    id: 'tool-autostate',
    title: 'Auto State Maker Utility',
    category: 'My Tools & Projects',
    description:
      'Custom productivity utility designed to speed up structured state generation and repetitive formatting workflows with clean instant output.',
    techStack: 'JavaScript, Automation Utility, Fast Web UI',
    liveUrl: '',
  },
  {
    id: 'tool-copyright',
    title: 'Copyright & Digital Protection Workflow Suite',
    category: 'My Tools & Projects',
    description:
      'Structured documentation, evidence redaction, DMCA notice templates, and official reporting checklists built for creators facing impersonation or unauthorized reposts.',
    techStack: 'DMCA Compliance, Media Protection, Redaction Pipeline',
    liveUrl: '/dmca',
  },
  {
    id: 'tool-reporting',
    title: 'Social Media & Ad Safety Reporting Toolkit',
    category: 'My Tools & Projects',
    description:
      'Organized tracking and reporting reference toolkit for official platform safety reviews across Facebook, Instagram, and TikTok violation reports.',
    techStack: 'Platform Safety, Evidence Structuring, Case Tracking',
    liveUrl: '/contact',
  },
];

function isProofCategory(cat = '') {
  const c = String(cat).toLowerCase();
  return (
    c.includes('fake') ||
    c.includes('harassment') ||
    c.includes('removed') ||
    c.includes('proof') ||
    c.includes('takedown') ||
    c.includes('copyright')
  );
}

export default function PortfolioClient({ projects = [] }) {
  const [activeTab, setActiveTab] = useState('all');
  const [previewItem, setPreviewItem] = useState(null);

  const proofProjects = useMemo(
    () => projects.filter((p) => isProofCategory(p.category)),
    [projects]
  );
  const customDbTools = useMemo(
    () => projects.filter((p) => !isProofCategory(p.category)),
    [projects]
  );

  const visibleProjects = useMemo(() => {
    if (activeTab === 'proof') return proofProjects;
    if (activeTab === 'tools') return customDbTools;
    return projects;
  }, [activeTab, projects, proofProjects, customDbTools]);

  const showBuiltTools = activeTab === 'all' || activeTab === 'tools';

  return (
    <>
      <section className="mb-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400 mb-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Verified Proof &amp; Custom Tools</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              My Work, Resolved Cases &amp; Tools
            </h2>
          </div>

          {/* Interactive Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'all', label: `All (${projects.length + BUILT_TOOLS.length})` },
              { id: 'proof', label: `Verified Work Proof (${proofProjects.length})` },
              {
                id: 'tools',
                label: `My Tools & Projects (${customDbTools.length + BUILT_TOOLS.length})`,
              },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`rounded-full px-4 py-2 text-xs font-extrabold uppercase tracking-wider transition-all ${
                  activeTab === t.id
                    ? 'bg-[#0055FF] text-white shadow-md shadow-blue-600/20'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-[#0055FF]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Uploaded Work Proof & DB Projects Grid */}
        {visibleProjects.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {visibleProjects.map((proj, idx) => {
              const tags = String(proj.techStack || '')
                .split(',')
                .map((t) => t.trim())
                .filter(Boolean);

              return (
                <article
                  key={proj._id}
                  onClick={() => proj.screenshotUrl && setPreviewItem(proj)}
                  role={proj.screenshotUrl ? 'button' : undefined}
                  tabIndex={proj.screenshotUrl ? 0 : undefined}
                  onKeyDown={(e) => {
                    if ((e.key === 'Enter' || e.key === ' ') && proj.screenshotUrl) {
                      e.preventDefault();
                      setPreviewItem(proj);
                    }
                  }}
                  className={`pf-card-lift group rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] hover:border-[#0055FF] flex flex-col ${
                    proj.screenshotUrl ? 'cursor-pointer' : ''
                  }`}
                >
                  <div className="relative w-full aspect-[16/10] bg-slate-900 overflow-hidden border-b border-slate-200 dark:border-slate-800">
                    {proj.screenshotUrl ? (
                      <>
                        <img
                          src={proj.screenshotUrl}
                          alt={proj.title}
                          loading={idx < 3 ? 'eager' : 'lazy'}
                          decoding="async"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <span className="absolute bottom-2.5 right-2.5 rounded-full bg-black/75 text-white text-[10px] font-bold px-2.5 py-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          Click to Zoom
                        </span>
                      </>
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 bg-gradient-to-br from-slate-900 to-slate-800 p-4 text-center">
                        <FolderGit2 className="w-10 h-10 text-[#0055FF] mb-2 opacity-80" />
                        <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                          {proj.category || 'Project'}
                        </span>
                      </div>
                    )}
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-emerald-600/95 text-white text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 shadow">
                      <BadgeCheck className="w-3 h-3" />
                      <span>{proj.category || 'Work Proof'}</span>
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col">
                    <h3 className="text-lg font-extrabold text-slate-900 dark:text-white group-hover:text-[#0055FF] transition-colors leading-snug mb-2">
                      {proj.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed flex-1">
                      {proj.description}
                    </p>

                    {tags.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[11px] font-bold rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2.5 py-0.5"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {(proj.liveUrl || proj.githubUrl) && (
                      <div
                        onClick={(e) => e.stopPropagation()}
                        className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-3"
                      >
                        {proj.liveUrl && (
                          <a
                            href={proj.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0055FF] hover:underline"
                          >
                            <Globe className="w-3.5 h-3.5" />
                            <span>Live Demo</span>
                          </a>
                        )}
                        {proj.githubUrl && (
                          <a
                            href={proj.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 hover:text-[#0055FF]"
                          >
                            <Code2 className="w-3.5 h-3.5" />
                            <span>Source</span>
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* My Tools & Systems Section */}
        {showBuiltTools && (
          <div className="mt-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[#0055FF]">
                <Wrench className="w-4 h-4" />
                <span>My Tools, Utilities &amp; Web Systems</span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 px-3 py-1 text-[11px] font-bold text-[#0055FF] dark:text-blue-300">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Upload screenshots anytime via /admin</span>
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {BUILT_TOOLS.map((tool) => (
                <div
                  key={tool.id}
                  className="pf-card-lift rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6 flex flex-col justify-between shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0055FF]/10 text-[#0055FF] dark:text-blue-300 text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1">
                        <Cpu className="w-3 h-3" />
                        <span>Custom Tool / System</span>
                      </span>
                      <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    </div>
                    <h3 className="text-lg font-extrabold text-slate-900 dark:text-white leading-snug">
                      {tool.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {tool.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      {tool.techStack.split(',').map((t) => (
                        <span
                          key={t}
                          className="text-[11px] font-bold rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2.5 py-0.5"
                        >
                          {t.trim()}
                        </span>
                      ))}
                    </div>
                    {tool.liveUrl &&
                      (tool.liveUrl.startsWith('/') ? (
                        <Link
                          href={tool.liveUrl}
                          className="inline-flex items-center gap-1 text-xs font-extrabold uppercase tracking-wider text-[#0055FF] hover:underline"
                        >
                          <span>Open</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      ) : (
                        <a
                          href={tool.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-extrabold uppercase tracking-wider text-[#0055FF] hover:underline"
                        >
                          <span>Visit</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </a>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Fullscreen Lightbox */}
      {previewItem && (
        <div
          onClick={() => setPreviewItem(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full rounded-2xl overflow-hidden bg-[#0B0F19] border border-slate-700 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setPreviewItem(null)}
              aria-label="Close preview"
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/70 hover:bg-[#0055FF] text-white inline-flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={previewItem.screenshotUrl}
              alt={previewItem.title}
              className="w-full h-auto max-h-[75vh] object-contain bg-[#050B24]"
            />
            <div className="p-5 border-t border-slate-800 text-white">
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-emerald-400">
                {previewItem.category}
              </span>
              <h3 className="text-lg sm:text-xl font-extrabold mt-1">{previewItem.title}</h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">
                {previewItem.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
