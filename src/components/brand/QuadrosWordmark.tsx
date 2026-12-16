'use client';

import React from 'react';
import { QuadrosMark } from '@/components/brand/QuadrosMark';

interface QuadrosWordmarkProps {
  theme?: 'light' | 'dark';
  markSize?: number;
  compact?: boolean;
  className?: string;
}

/**
 * Flyer-inspired brand lockup: isometric mark + hairline divider +
 * Michroma uppercase QUADROS over Poppins descriptor.
 */
export function QuadrosWordmark({
  theme = 'light',
  markSize = 32,
  compact = false,
  className = '',
}: QuadrosWordmarkProps) {
  const isDark = theme === 'dark';

  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <QuadrosMark
        size={markSize}
        variant={isDark ? 'mono-light' : 'color'}
        hoverBevel
      />
      <span
        className={`h-7 w-px ${isDark ? 'bg-[var(--q-line-dark)]' : 'bg-[var(--q-line)]'}`}
        aria-hidden="true"
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display uppercase tracking-[0.22em] ${
            compact ? 'text-[13px]' : 'text-sm sm:text-[15px]'
          } ${isDark ? 'text-paper' : 'text-ink'}`}
        >
          QUADROS
        </span>
        {!compact && (
          <span
            className={`mt-1 font-sans text-[10px] sm:text-[11px] font-normal tracking-[0.04em] ${
              isDark ? 'text-ash-q' : 'text-ink-muted'
            }`}
          >
            Woodworks &amp; Custom Furniture
          </span>
        )}
      </span>
    </span>
  );
}
