'use client';

import { useEffect } from 'react';

export default function ContentProtection({ canonicalUrl = '', siteName = 'Jahedul Islam Hridoy Tribune' }) {
  useEffect(() => {
    const year = new Date().getFullYear();

    function handleCopy(e) {
      const selection = window.getSelection()?.toString();
      if (!selection || selection.trim().length < 20) return;
      const sourceUrl = canonicalUrl || window.location.href;
      const attribution = `\n\n— Original report by ${siteName}: ${sourceUrl}\n© ${year} ${siteName}. Unauthorized copying or republication is strictly prohibited and subject to DMCA takedown.`;
      if (e.clipboardData) {
        e.preventDefault();
        e.clipboardData.setData('text/plain', selection + attribution);
      }
    }

    function handleContextMenu(e) {
      const target = e.target;
      if (target && (target.tagName === 'IMG' || target.closest('article'))) {
        e.preventDefault();
      }
    }

    function handleDragStart(e) {
      if (e.target && e.target.tagName === 'IMG') {
        e.preventDefault();
      }
    }

    document.addEventListener('copy', handleCopy);
    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('dragstart', handleDragStart);

    return () => {
      document.removeEventListener('copy', handleCopy);
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('dragstart', handleDragStart);
    };
  }, [canonicalUrl, siteName]);

  return null;
}
