'use client';

import { useState, useEffect } from 'react';
import { getFallbackImage } from '@/lib/demo';

export default function NewsImage({
  src,
  alt,
  category = 'chattogram',
  slug = '',
  className = 'w-full h-full object-cover',
  priority = false,
}) {
  const fallback = getFallbackImage(category, slug);
  const initialSrc = src && src.trim() ? src.trim() : fallback;
  const [imgSrc, setImgSrc] = useState(initialSrc);

  useEffect(() => {
    setImgSrc(src && src.trim() ? src.trim() : fallback);
  }, [src, fallback]);

  return (
    <img
      src={imgSrc}
      alt={alt || 'Jahedul Islam Hridoy Tribune photo'}
      loading={priority ? 'eager' : 'lazy'}
      onError={() => {
        if (imgSrc !== fallback) {
          setImgSrc(fallback);
        }
      }}
      className={className}
    />
  );
}
