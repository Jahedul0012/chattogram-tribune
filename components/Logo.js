import Link from 'next/link';

export function TribuneLogo({
  tagline = 'Official Website · জাহিদুল ইসলাম হৃদয়',
  size = 'lg',
  light = false,
  align = 'center',
}) {
  const titleClasses =
    size === 'sm'
      ? 'text-xl sm:text-2xl tracking-tight'
      : 'text-2xl sm:text-4xl md:text-[44px] leading-tight tracking-tight';

  const hasBanglaSplit = typeof tagline === 'string' && tagline.includes('·');
  const [enPart, bnPart] = hasBanglaSplit
    ? tagline.split('·').map((s) => s.trim())
    : [tagline, ''];

  return (
    <Link
      href="/"
      className={`inline-flex flex-col ${
        align === 'left' ? 'items-start text-left' : 'items-center text-center'
      } group focus:outline-none`}
    >
      <span className={`font-serif font-black ${titleClasses}`}>
        <span className={light ? 'text-white' : 'text-[#111827] dark:text-white'}>
          Jahedul Islam
        </span>{' '}
        <span className="text-[var(--accent)]">Hridoy</span>
      </span>
      {tagline ? (
        hasBanglaSplit ? (
          <span className="mt-1 inline-flex flex-wrap items-center justify-center gap-2">
            <span
              className={`text-[10px] sm:text-[11px] font-sans font-semibold uppercase tracking-[0.2em] ${
                light ? 'text-slate-400' : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              {enPart}
            </span>
            <span
              className={light ? 'text-slate-600' : 'text-slate-300 dark:text-slate-600'}
              aria-hidden="true"
            >
              |
            </span>
            <span
              style={{ fontFamily: "'Noto Serif Bengali', 'Hind Siliguri', serif" }}
              className={`tracking-normal font-bold leading-snug ${
                size === 'sm' ? 'text-sm sm:text-base' : 'text-base sm:text-lg md:text-[19px]'
              } ${light ? 'text-slate-100' : 'text-slate-800 dark:text-slate-100'}`}
            >
              {bnPart}
            </span>
          </span>
        ) : (
          <span
            style={{ fontFamily: "'Noto Serif Bengali', 'Hind Siliguri', sans-serif" }}
            className={`mt-1 text-xs sm:text-sm font-semibold tracking-normal ${
              light ? 'text-slate-300' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            {tagline}
          </span>
        )
      ) : null}
    </Link>
  );
}

export function CTMonogram({ light = false }) {
  return (
    <Link
      href="/"
      aria-label="Jahedul Islam Hridoy Home"
      className="inline-flex items-center font-serif font-black text-xl tracking-tighter leading-none shrink-0"
    >
      <span className={light ? 'text-white' : 'text-[#111827] dark:text-white'}>JI</span>
      <span className="text-[var(--accent)]">H</span>
    </Link>
  );
}
