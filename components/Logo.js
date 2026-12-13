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
        <span
          className={`mt-1 text-[10px] sm:text-[11px] font-sans font-semibold uppercase tracking-[0.22em] ${
            light ? 'text-slate-300' : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          {tagline}
        </span>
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
