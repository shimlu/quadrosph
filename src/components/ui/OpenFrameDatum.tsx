'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface OpenFrameDatumProps {
  children: React.ReactNode;
  dimensionsLabel?: string;
  finishLabel?: string;
  theme?: 'light' | 'dark';
  className?: string;
}

/**
 * Architectural Open-Frame Datum with leader hairline and diamond datum point.
 */
export function OpenFrameDatum({
  children,
  dimensionsLabel,
  finishLabel,
  theme = 'light',
  className = '',
}: OpenFrameDatumProps) {
  const borderColor =
    theme === 'dark' ? 'border-[rgba(247,247,245,0.22)]' : 'border-[rgba(17,17,17,0.18)]';
  const labelColor = theme === 'dark' ? 'text-ash-q' : 'text-ink-muted';
  const accentColor = theme === 'dark' ? 'bg-grain-light' : 'bg-grain';

  return (
    <div className={`relative ${className}`}>
      {(dimensionsLabel || finishLabel) && (
        <div className={`mb-2.5 flex items-center justify-between gap-4 type-mono ${labelColor}`}>
          <span className="inline-flex items-center gap-2">
            <span
              className={`inline-block h-2 w-2 rotate-45 ${accentColor}`}
              aria-hidden="true"
            />
            {dimensionsLabel ?? 'SPEC'}
          </span>
          {finishLabel && <span className="truncate">{finishLabel}</span>}
        </div>
      )}

      <div className="relative p-2 sm:p-3">
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.65, 0, 0.35, 1] }}
          className={`pointer-events-none absolute top-0 left-0 right-4 h-px origin-left border-t ${borderColor}`}
          aria-hidden="true"
        />
        <motion.span
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.65, 0, 0.35, 1], delay: 0.08 }}
          className={`pointer-events-none absolute top-0 right-0 bottom-6 w-px origin-top border-r ${borderColor}`}
          aria-hidden="true"
        />
        <motion.span
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1], delay: 0.06 }}
          className={`pointer-events-none absolute top-0 left-0 bottom-10 w-px origin-top border-l ${borderColor}`}
          aria-hidden="true"
        />
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1], delay: 0.14 }}
          className={`pointer-events-none absolute bottom-0 right-0 w-16 h-px origin-right border-b ${borderColor}`}
          aria-hidden="true"
        />

        {children}
      </div>
    </div>
  );
}
