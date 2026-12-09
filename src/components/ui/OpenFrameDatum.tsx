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
 * Signature Device: The Open-Frame Datum.
 * Mirrors a notched open architectural frame with a 1px
 * architectural hairline that traces along the frame and displays live datum coordinates.
 */
export function OpenFrameDatum({
  children,
  dimensionsLabel,
  finishLabel,
  theme = 'light',
  className = '',
}: OpenFrameDatumProps) {
  const borderColor =
    theme === 'dark' ? 'border-[rgba(244,242,237,0.22)]' : 'border-[rgba(30,25,22,0.18)]';
  const labelColor = theme === 'dark' ? 'text-chalk-muted' : 'text-ash';
  const accentColor = theme === 'dark' ? 'bg-narra-dark' : 'bg-narra';

  return (
    <div className={`relative ${className}`}>
      {(dimensionsLabel || finishLabel) && (
        <div className={`mb-2.5 flex items-center justify-between gap-4 type-mono ${labelColor}`}>
          <span className="inline-flex items-center gap-2">
            <span className={`inline-block h-1.5 w-1.5 ${accentColor}`} aria-hidden="true" />
            {dimensionsLabel ?? 'DATUM'}
          </span>
          {finishLabel && <span className="truncate">{finishLabel}</span>}
        </div>
      )}

      <div className="relative p-2 sm:p-3">
        {/* Top & Right architectural hairline */}
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
          className={`pointer-events-none absolute top-0 left-0 right-4 h-px origin-left border-t ${borderColor}`}
          aria-hidden="true"
        />
        <motion.span
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1], delay: 0.1 }}
          className={`pointer-events-none absolute top-0 right-0 bottom-6 w-px origin-top border-r ${borderColor}`}
          aria-hidden="true"
        />
        {/* Left partial hairline with intentional open corner notch */}
        <motion.span
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.65, 0, 0.35, 1], delay: 0.08 }}
          className={`pointer-events-none absolute top-0 left-0 bottom-10 w-px origin-top border-l ${borderColor}`}
          aria-hidden="true"
        />
        {/* Bottom-right return hairline */}
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.65, 0, 0.35, 1], delay: 0.18 }}
          className={`pointer-events-none absolute bottom-0 right-0 w-16 h-px origin-right border-b ${borderColor}`}
          aria-hidden="true"
        />

        {children}
      </div>
    </div>
  );
}
