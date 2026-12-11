'use client';

import { useEffect } from 'react';

export function applyDarkPreference(mode) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  if (mode === 'dark') {
    root.classList.add('dark');
  } else if (mode === 'light') {
    root.classList.remove('dark');
  } else {
    const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;
    root.classList.toggle('dark', Boolean(prefersDark));
  }
}

export default function ThemeClientInit({ defaultMode = 'light' }) {
  useEffect(() => {
    const saved = window.localStorage.getItem('jiht-color-mode');
    applyDarkPreference(saved || defaultMode);

    const media = window.matchMedia?.('(prefers-color-scheme: dark)');
    const onMediaChange = () => {
      const currentSaved = window.localStorage.getItem('jiht-color-mode');
      if ((currentSaved || defaultMode) === 'system') {
        applyDarkPreference('system');
      }
    };
    media?.addEventListener?.('change', onMediaChange);
    return () => media?.removeEventListener?.('change', onMediaChange);
  }, [defaultMode]);

  return null;
}
