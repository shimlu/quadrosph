'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EASE_SETTLE } from '@/components/ui/MotionPrimitives';

interface SplitTextProps {
  text: string;
  mode?: 'words' | 'chars';
  className?: string;
  delay?: number;
  stagger?: number;
  immediate?: boolean;
}

/**
 * Per-word or per-character masked vertical rise for headlines.
 */
export function SplitText({
  text,
  mode = 'words',
  className = '',
  delay = 0,
  stagger = 0.045,
  immediate = true,
}: SplitTextProps) {
  const shouldReduce = useReducedMotion();

  if (shouldReduce) {
    return <span className={className}>{text}</span>;
  }

  const tokens = mode === 'chars' ? Array.from(text) : text.split(' ');

  return (
    <span className={`inline-block ${className}`} aria-label={text}>
      {tokens.map((token, idx) => {
        const display =
          mode === 'words' && idx < tokens.length - 1 ? `${token}\u00A0` : token;

        return (
          <span
            key={`${token}-${idx}`}
            className="inline-block overflow-hidden align-bottom"
            aria-hidden="true"
          >
            {immediate ? (
              <motion.span
                className="inline-block"
                initial={{ y: '110%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{
                  duration: 0.62,
                  delay: delay + idx * stagger,
                  ease: EASE_SETTLE,
                }}
              >
                {display}
              </motion.span>
            ) : (
              <motion.span
                className="inline-block"
                initial={{ y: '110%', opacity: 0 }}
                whileInView={{ y: '0%', opacity: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.62,
                  delay: delay + idx * stagger,
                  ease: EASE_SETTLE,
                }}
              >
                {display}
              </motion.span>
            )}
          </span>
        );
      })}
    </span>
  );
}
