'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EASE_SETTLE } from '@/components/ui/MotionPrimitives';

interface DiamondRevealProps {
  children: React.ReactNode;
  className?: string;
  toRect?: boolean;
  delay?: number;
  immediate?: boolean;
}

const CLIP_POINT =
  'polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%, 50% 50%, 50% 50%, 50% 50%, 50% 50%)';
const CLIP_DIAMOND =
  'polygon(50% 0%, 50% 0%, 100% 50%, 100% 50%, 50% 100%, 50% 100%, 0% 50%, 0% 50%)';
const CLIP_RECT =
  'polygon(0% 0%, 100% 0%, 100% 0%, 100% 100%, 100% 100%, 0% 100%, 0% 100%, 0% 0%)';

/**
 * Clips content from a center point -> diamond -> (optional) full rectangle.
 */
export function DiamondReveal({
  children,
  className = '',
  toRect = false,
  delay = 0,
  immediate = false,
}: DiamondRevealProps) {
  const shouldReduce = useReducedMotion();

  if (shouldReduce) {
    return (
      <div
        className={className}
        style={!toRect ? { clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' } : undefined}
      >
        {children}
      </div>
    );
  }

  const target = toRect ? [CLIP_POINT, CLIP_DIAMOND, CLIP_RECT] : CLIP_DIAMOND;

  if (immediate) {
    return (
      <motion.div
        initial={{ clipPath: CLIP_POINT, opacity: 0.4 }}
        animate={{ clipPath: target, opacity: 1 }}
        transition={{ duration: toRect ? 0.85 : 0.65, delay, ease: EASE_SETTLE }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ clipPath: CLIP_POINT, opacity: 0.4 }}
      whileInView={{ clipPath: target, opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: toRect ? 0.85 : 0.65, delay, ease: EASE_SETTLE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
