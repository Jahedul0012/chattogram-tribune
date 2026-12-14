'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function ContentProtection({
  canonicalUrl = '',
  siteName = 'Jahedul Islam Hridoy',
}) {
  const pathname = usePathname();

  useEffect(() => {
    // Allow full copy/paste/edit inside Admin Panel
    if (pathname && pathname.startsWith('/admin')) return;

    const year = new Date().getFullYear();

    function handleCopy(e) {
      const target = e.target;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
      const sourceUrl = canonicalUrl || window.location.href;
      const notice = `© ${year} ${siteName} (${sourceUrl}) — DMCA Protected Content. Unauthorized copying, scraping, or republication is strictly prohibited.`;
      if (e.clipboardData) {
        e.preventDefault();
        e.clipboardData.setData('text/plain', notice);
      }
    }

    function handleContextMenu(e) {
      const target = e.target;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
      e.preventDefault();
    }

    function handleDragStart(e) {
      if (e.target && (e.target.tagName === 'IMG' || e.target.tagName === 'A')) {
        e.preventDefault();
      }
    }

    function handleKeyDown(e) {
      const target = e.target;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
      const key = (e.key || '').toLowerCase();
      const ctrlOrMeta = e.ctrlKey || e.metaKey;

      // Block View Source (Ctrl+U), Save Page (Ctrl+S), Print (Ctrl+P), DevTools (Ctrl+Shift+I/J/C, F12)
      if (
        (ctrlOrMeta && (key === 'u' || key === 's' || key === 'p' || key === 'c')) ||
        (ctrlOrMeta && e.shiftKey && (key === 'i' || key === 'j' || key === 'c')) ||
        e.key === 'F12'
      ) {
        e.preventDefault();
      }
    }

    document.addEventListener('copy', handleCopy);
    document.addEventListener('cut', handleCopy);
    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('dragstart', handleDragStart);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('copy', handleCopy);
      document.removeEventListener('cut', handleCopy);
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('dragstart', handleDragStart);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [pathname, canonicalUrl, siteName]);

  return null;
}
