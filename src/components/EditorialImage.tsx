import React, { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  fallbackSubtitle?: string;
}

export const EditorialImage: React.FC<EditorialImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackSubtitle,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-soft-blush border border-champagne-gold/40 p-8 text-center ${className}`}
      >
        <svg
          className="w-8 h-6 text-champagne-gold mb-4"
          viewBox="0 0 32 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.1"
          aria-hidden="true"
        >
          <path d="M4 20L16 4L28 20" />
          <path d="M9 15H23" />
          <circle cx="16" cy="4" r="1.2" fill="currentColor" stroke="none" />
        </svg>
        <span className="font-headline text-headline-sm text-deep-plum">{fallbackTitle}</span>
        {fallbackSubtitle && (
          <span className="font-label text-label-sm uppercase text-muted-plum mt-2">
            {fallbackSubtitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
