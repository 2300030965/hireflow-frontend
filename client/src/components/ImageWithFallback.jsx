import { useState } from 'react';
import { Briefcase } from 'lucide-react';

export const ImageWithFallback = ({
  src,
  alt,
  className = '',
  fallbackClassName = '',
  loading = 'lazy',
  fallbackLabel = 'HireFlow',
  ...props
}) => {
  const [errored, setErrored] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (!src || errored) {
    return (
      <div
        role="img"
        aria-label={alt || fallbackLabel}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#5145CD]/15 via-[#8B5CF6]/15 to-[#06B6D4]/15 text-[#5145CD] dark:text-[#8B5CF6] ${fallbackClassName || className}`}
      >
        <Briefcase className="h-10 w-10 opacity-80" />
        <span className="mt-2 text-xs font-semibold tracking-wide opacity-80">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      onLoad={() => setLoaded(true)}
      onError={() => setErrored(true)}
      className={`transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-90'} ${className}`}
      {...props}
    />
  );
};
