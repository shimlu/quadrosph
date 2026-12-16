'use client';

import React, { useRef, useState } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';

interface MarqueeProps {
  children: React.ReactNode;
  baseVelocity?: number;
  className?: string;
}

/**
 * Velocity-aware infinite horizontal marquee.
 * Speeds up or reverses subtly with scroll velocity, pauses on hover,
 * and falls back to static layout under prefers-reduced-motion.
 */
export function Marquee({
  children,
  baseVelocity = -3.2,
  className = '',
}: MarqueeProps) {
  const shouldReduce = useReducedMotion();
  const [paused, setPaused] = useState(false);

  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 380,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 4.5], {
    clamp: false,
  });

  const directionFactor = useRef<number>(1);

  useAnimationFrame((_, delta) => {
    if (shouldReduce || paused) return;

    const dt = Math.min(delta, 50) / 1000;
    let moveBy = directionFactor.current * baseVelocity * dt;

    const v = velocityFactor.get();
    if (v < 0) {
      directionFactor.current = -1;
    } else if (v > 0) {
      directionFactor.current = 1;
    }

    moveBy += directionFactor.current * moveBy * Math.min(Math.abs(v), 4);

    let next = baseX.get() + moveBy;
    if (next <= -50) {
      next = 0;
    } else if (next > 0) {
      next = -50;
    }
    baseX.set(next);
  });

  const x = useTransform(baseX, (v) => `${v}%`);

  if (shouldReduce) {
    return (
      <div className={`flex flex-wrap items-center justify-center gap-x-6 gap-y-2 py-2 ${className}`}>
        {children}
      </div>
    );
  }

  return (
    <div
      className={`overflow-hidden select-none ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <motion.div className="flex w-max flex-nowrap items-center will-change-transform" style={{ x }}>
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </motion.div>
    </div>
  );
}
