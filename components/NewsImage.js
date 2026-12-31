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

  // Preserve portrait headroom by defaulting object-cover crops to upper-center framing
  const finalClass =
    className.includes('object-cover') && !className.includes('object-top') && !className.includes('object-[')
      ? `${className} object-[center_18%]`
      : className;

  return (
    <img
      src={imgSrc}
      alt={alt || 'Jahedul Islam Hridoy News photo'}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => {
        if (imgSrc !== fallback) {
          setImgSrc(fallback);
        }
      }}
      className={finalClass}
    />
  );
}
