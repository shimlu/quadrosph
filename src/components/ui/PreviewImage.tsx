import Image from 'next/image';
import React from 'react';
import { QuadrosMark } from '@/components/brand/QuadrosMark';

export type CropMode = 'wood-framed' | 'bottom-bar' | 'clean';

interface PreviewImageProps {
  src?: string;
  alt: string;
  cropMode?: CropMode;
  objectPosition?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
}

/**
 * Renders local image when src starts with '/', with uniform QUADROS tonal grading + grain,
 * otherwise renders a clean architectural charcoal diamond placeholder.
 */
export function PreviewImage({
  src,
  alt,
  cropMode = 'clean',
  objectPosition,
  sizes = '(max-width: 768px) 50vw, 33vw',
  priority = false,
  className = '',
}: PreviewImageProps) {
  if (!src || !src.startsWith('/')) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative h-full w-full overflow-hidden bg-charcoal border border-black-q flex flex-col items-center justify-center p-5 text-center ${className}`}
      >
        <div
          className="pointer-events-none absolute inset-0 q-diamond-pattern opacity-65"
          aria-hidden="true"
        />
        <div className="relative z-10 flex flex-col items-center gap-3">
          <QuadrosMark size={36} variant="mono-light" />
          <span className="type-mono text-paper uppercase tracking-[0.14em] max-w-full truncate">
            {alt}
          </span>
        </div>
      </div>
    );
  }

  const cropClasses =
    cropMode === 'wood-framed'
      ? 'scale-[1.2] object-center'
      : cropMode === 'bottom-bar'
        ? 'scale-[1.12] object-[50%_38%]'
        : 'object-cover object-center';

  return (
    <div className={`relative h-full w-full overflow-hidden bg-mist-deep ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        draggable={false}
        style={objectPosition ? { objectPosition } : undefined}
        className={`pointer-events-none select-none object-cover q-photo-grade transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${cropClasses}`}
      />
      <div className="pointer-events-none absolute inset-0 q-grain-overlay" aria-hidden="true" />
    </div>
  );
}
