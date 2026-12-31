'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

export default function NavigationProgress() {
  const pathname = usePathname();
  const [state, setState] = useState('idle'); // 'idle' | 'loading' | 'done'
  const timerRef = useRef(null);
  const doneRef = useRef(null);

  useEffect(() => {
    // Route changed: complete progress bar smoothly
    if (timerRef.current) clearTimeout(timerRef.current);
    setState((prev) => {
      if (prev === 'loading') {
        if (doneRef.current) clearTimeout(doneRef.current);
        doneRef.current = setTimeout(() => setState('idle'), 220);
        return 'done';
      }
      return 'idle';
    });
  }, [pathname]);

  useEffect(() => {
    function onClick(e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      const anchor = e.target?.closest?.('a[href]');
      if (!anchor) return;
      if (anchor.target && anchor.target !== '_self') return;
      if (anchor.hasAttribute('download')) return;

      const rawHref = anchor.getAttribute('href') || '';
      if (!rawHref || rawHref.startsWith('#') || rawHref.startsWith('mailto:') || rawHref.startsWith('tel:')) {
        return;
      }

      try {
        const dest = new URL(anchor.href, window.location.origin);
        if (dest.origin !== window.location.origin) return;
        if (dest.pathname === window.location.pathname && dest.search === window.location.search) {
          return;
        }
      } catch {
        return;
      }

      if (doneRef.current) clearTimeout(doneRef.current);
      setState('loading');
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setState('idle'), 8000);
    }

    document.addEventListener('click', onClick, true);
    return () => {
      document.removeEventListener('click', onClick, true);
      if (timerRef.current) clearTimeout(timerRef.current);
      if (doneRef.current) clearTimeout(doneRef.current);
    };
  }, []);

  if (state === 'idle') return null;

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[9999] h-[3px] pointer-events-none overflow-hidden"
    >
      <div
        className={`h-full bg-gradient-to-r from-[#0055FF] via-sky-400 to-[#0055FF] shadow-[0_0_10px_rgba(0,85,255,0.7)] transition-all ease-out ${
          state === 'loading'
            ? 'w-[78%] duration-[600ms] opacity-100'
            : 'w-full duration-150 opacity-0'
        }`}
      />
    </div>
  );
}
