'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

interface ParallaxImageProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Image-only clipped parallax (max +/- 6% vertical translate).
 * Never applied to text. Disabled under prefers-reduced-motion.
 */
export function ParallaxImage({ children, className = '' }: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div
        style={shouldReduce ? undefined : { y }}
        className="h-[114%] w-full -mt-[7%]"
      >
        {children}
      </motion.div>
    </div>
  );
}
