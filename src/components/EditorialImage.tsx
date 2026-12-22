import { useEffect, useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  sizes?: string;
}

export function EditorialImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  loading = 'lazy',
  fetchPriority,
  sizes,
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-gradient-to-br from-light-surface-container via-light-surface-variant to-light-secondary flex flex-col items-center justify-center p-gutter-md text-center"
      >
        <span className="font-display text-headline-sm text-light-primary tracking-widest uppercase">
          THE SOLE EDIT
        </span>
        <span className="font-body text-body-sm text-light-on-surface-variant mt-gutter-xs line-clamp-2">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding={loading === 'eager' ? 'sync' : 'async'}
      fetchPriority={fetchPriority}
      sizes={sizes}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
