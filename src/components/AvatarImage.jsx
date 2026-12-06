import React, { useState } from 'react';
import { portfolioConfig } from '../data/portfolioConfig';

/**
 * Reusable portrait component with automatic dark-square monogram fallback ('GV')
 * if the remote avatar image fails to load.
 */
export default function AvatarImage({
  className = '',
  sizeClass = 'w-10 h-10',
  roundedClass = 'rounded-xl',
  textSizeClass = 'text-xs',
  alt = portfolioConfig.profile.avatarAlt,
  src = portfolioConfig.profile.avatarUrl,
}) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        aria-label={alt}
        className={`${sizeClass} ${roundedClass} ${className} bg-[#0B0B0E] text-[#F7F7F5] border border-white/15 flex items-center justify-center font-display font-bold tracking-tight select-none`}
      >
        <span className={textSizeClass}>{portfolioConfig.brand.monogram}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      loading="eager"
      decoding="async"
      className={`${sizeClass} ${roundedClass} ${className} object-cover object-top select-none bg-[#0B0B0E]`}
    />
  );
}
