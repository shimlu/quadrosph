import Image from 'next/image';
import React from 'react';

export type CropMode = 'wood-framed' | 'bottom-bar' | 'clean';

interface PreviewImageProps {
  src?: string;
  alt: string;
  cropMode?: CropMode;
  sizes?: string;
  priority?: boolean;
  className?: string;
}

/**
 * Renders local image when src starts with '/', otherwise renders a clean
 * architectural tonal placeholder surface.
 */
export function PreviewImage({
  src,
  alt,
  cropMode = 'clean',
  sizes = '(max-width: 768px) 50vw, 33vw',
  priority = false,
  className = '',
}: PreviewImageProps) {
  if (!src || !src.startsWith('/')) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative h-full w-full overflow-hidden bg-limestone-soft border border-[var(--line-hairline)] flex items-end p-4 ${className}`}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.18]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(30,25,22,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(30,25,22,0.16) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
          }}
          aria-hidden="true"
        />
        <span className="relative z-10 type-mono text-ash uppercase truncate max-w-full">
          {alt}
        </span>
      </div>
    );
  }

  const cropClasses =
    cropMode === 'wood-framed'
      ? 'scale-[1.24] object-center'
      : cropMode === 'bottom-bar'
        ? 'scale-[1.14] object-[50%_38%]'
        : 'object-cover object-center';

  return (
    <div className={`relative h-full w-full overflow-hidden bg-limestone-soft ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        draggable={false}
        className={`pointer-events-none select-none object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${cropClasses}`}
      />
    </div>
  );
}
