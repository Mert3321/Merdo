import { useState } from 'react';
import { Layers } from 'lucide-react';

interface StudioImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
}

export function StudioImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Nokta Stüdyo',
  fallbackSubtitle = 'Dijital Ürün Vitrini',
}: StudioImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-surface-container-low via-primary-container/40 to-surface-container text-on-surface ${className}`}
      >
        <div className="w-12 h-12 rounded-md bg-primary text-on-primary flex items-center justify-center mb-3">
          <Layers className="w-6 h-6" aria-hidden="true" />
        </div>
        <span className="font-display text-title-md font-semibold text-on-surface">{fallbackTitle}</span>
        <span className="font-body text-body-sm text-on-surface-variant mt-1">{fallbackSubtitle}</span>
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
}
