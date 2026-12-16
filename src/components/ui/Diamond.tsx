import React from 'react';
import { QuadrosMark } from '@/components/brand/QuadrosMark';
import { getMessengerUrl } from '@/lib/messaging';
import { MessengerIcon } from '@/components/brand/SocialIcons';

interface DiamondProps {
  children?: React.ReactNode;
  className?: string;
  innerClassName?: string;
  bevel?: boolean;
  framed?: boolean;
  style?: React.CSSProperties;
}

/**
 * Core 45-degree geometry primitive:
 * Clips children to a rotated square with optional thick black frame and isometric bevel faces.
 */
export function Diamond({
  children,
  className = '',
  innerClassName = '',
  bevel = false,
  framed = false,
  style,
}: DiamondProps) {
  return (
    <div className={`relative select-none ${className}`} style={style}>
      {bevel && (
        <svg
          viewBox="0 0 100 100"
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          aria-hidden="true"
        >
          {/* Upper-right light bevel face (--q-ash) */}
          <polygon points="50,0 59,0 109,50 100,50" fill="#8A8A8A" />
          {/* Lower-right dark bevel face (--q-steel) */}
          <polygon points="100,50 109,50 59,100 50,100" fill="#4D4B4B" />
        </svg>
      )}

      {/* Thick black diamond border frame */}
      {framed && (
        <div
          className="pointer-events-none absolute inset-0 bg-black-q"
          style={{
            clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
          }}
          aria-hidden="true"
        />
      )}

      {/* Main clipped diamond content */}
      <div
        className={`relative h-full w-full overflow-hidden ${innerClassName}`}
        style={{
          clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
          transform: framed ? 'scale(0.92)' : undefined,
        }}
      >
        {children}
      </div>
    </div>
  );
}

interface DiamondPlaceholderProps {
  label: string;
  showCta?: boolean;
  className?: string;
}

/**
 * Branded charcoal placeholder tile for categories awaiting project photos.
 */
export function DiamondPlaceholder({
  label,
  showCta = false,
  className = '',
}: DiamondPlaceholderProps) {
  return (
    <div
      className={`relative h-full w-full overflow-hidden bg-charcoal text-paper border border-black-q flex flex-col items-center justify-center p-6 text-center ${className}`}
    >
      <div className="pointer-events-none absolute inset-0 q-diamond-pattern opacity-70" aria-hidden="true" />
      <div className="relative z-10 flex flex-col items-center gap-3.5 max-w-[26ch]">
        <QuadrosMark size={44} variant="mono-light" />
        <p className="type-eyebrow text-[10px] text-paper tracking-[0.22em]">{label}</p>
        <p className="font-sans text-xs text-ash-q leading-relaxed">
          Photos coming soon — ask us for samples on Messenger.
        </p>
        {showCta && (
          <a
            href={getMessengerUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary-light mt-1 inline-flex min-h-[44px] items-center gap-2 px-4 type-label"
          >
            <MessengerIcon className="h-4 w-4" />
            <span>Ask on Messenger</span>
          </a>
        )}
      </div>
    </div>
  );
}
