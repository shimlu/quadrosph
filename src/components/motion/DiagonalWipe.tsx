'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EASE_SETTLE } from '@/components/ui/MotionPrimitives';

interface DiagonalWipeProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

/**
 * 45-degree diagonal clip-path wipe from bottom-left to top-right.
 */
export function DiagonalWipe({
  children,
  className = '',
  delay = 0,
  immediate = false,
}: DiagonalWipeProps) {
  const shouldReduce = useReducedMotion();

  if (shouldReduce) {
    return <div className={className}>{children}</div>;
  }

  const initialClip = 'polygon(0% 100%, 0% 100%, 0% 100%, 0% 100%)';
  const midClip = 'polygon(0% 100%, 100% 0%, 100% 100%, 0% 100%)';
  const fullClip = 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)';

  if (immediate) {
    return (
      <motion.div
        initial={{ clipPath: initialClip, opacity: 0.85 }}
        animate={{ clipPath: [initialClip, midClip, fullClip], opacity: 1 }}
        transition={{ duration: 0.72, delay, ease: EASE_SETTLE }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ clipPath: initialClip, opacity: 0.85 }}
      whileInView={{ clipPath: [initialClip, midClip, fullClip], opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.72, delay, ease: EASE_SETTLE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
