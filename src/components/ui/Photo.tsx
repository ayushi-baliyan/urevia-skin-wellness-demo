import { useState } from 'react';
import type { ImageAsset } from '../../data/images';
import { cn } from '../../lib/cn';

interface PhotoProps {
  image: ImageAsset;
  /** Tailwind classes that size the frame, e.g. "aspect-[4/5] rounded-t-full". */
  className?: string;
  /** Responsive `sizes` attribute, so the browser downloads the smallest adequate file. */
  sizes: string;
  /** Set for the single above-the-fold image. All others are lazy-loaded. */
  priority?: boolean;
  widths?: readonly number[];
  imgClassName?: string;
}

const DEFAULT_WIDTHS = [480, 800, 1200, 1600] as const;

function buildUrl(id: string, width: number): string {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=70&w=${width}`;
}

export function Photo({
  image,
  className,
  sizes,
  priority = false,
  widths = DEFAULT_WIDTHS,
  imgClassName,
}: PhotoProps) {
  const [failed, setFailed] = useState(false);
  const largest = widths[widths.length - 1];

  return (
    <div className={cn('relative overflow-hidden bg-sand-200', className)}>
      {failed ? (
        <div
          role="img"
          aria-label={image.alt}
          className="absolute inset-0 bg-gradient-to-br from-sand-100 via-sand-200 to-sage-200"
        />
      ) : (
        <img
          src={buildUrl(image.id, largest)}
          srcSet={widths.map((w) => `${buildUrl(image.id, w)} ${w}w`).join(', ')}
          sizes={sizes}
          alt={image.alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          // React 18 only forwards the lowercase attribute name.
          {...(priority ? ({ fetchpriority: 'high' } as Record<string, string>) : {})}
          onError={() => setFailed(true)}
          style={{ objectPosition: image.position ?? '50% 50%' }}
          className={cn('absolute inset-0 h-full w-full object-cover', imgClassName)}
        />
      )}
    </div>
  );
}
