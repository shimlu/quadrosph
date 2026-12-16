'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { EASE_SETTLE } from '@/components/ui/MotionPrimitives';

interface CursorPreviewProps {
  active: boolean;
  imageSrc: string | null;
  alt: string;
  objectPosition?: string;
}

/**
 * Spring-following diamond-masked floating image preview for Services Index hover.
 */
export function CursorPreview({
  active,
  imageSrc,
  alt,
  objectPosition,
}: CursorPreviewProps) {
  const shouldReduce = useReducedMotion();
  const rawX = useMotionValue(-300);
  const rawY = useMotionValue(-300);

  const springX = useSpring(rawX, { stiffness: 260, damping: 28, mass: 0.55 });
  const springY = useSpring(rawY, { stiffness: 260, damping: 28, mass: 0.55 });

  useEffect(() => {
    if (shouldReduce) return;
    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX + 28);
      rawY.set(e.clientY - 130);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [rawX, rawY, shouldReduce]);

  if (shouldReduce) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: springX, y: springY }}
      className="pointer-events-none fixed top-0 left-0 z-30 hidden lg:block h-[240px] w-[240px]"
    >
      <AnimatePresence mode="wait">
        {active && imageSrc && (
          <motion.div
            key={imageSrc}
            initial={{
              opacity: 0,
              scale: 0.55,
              clipPath: 'polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%)',
            }}
            animate={{
              opacity: 1,
              scale: 1,
              clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
            }}
            exit={{
              opacity: 0,
              scale: 0.6,
              clipPath: 'polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%)',
            }}
            transition={{ duration: 0.34, ease: EASE_SETTLE }}
            className="relative h-full w-full bg-black-q p-2 shadow-2xl"
          >
            <div
              className="relative h-full w-full overflow-hidden bg-charcoal"
              style={{
                clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
              }}
            >
              <Image
                src={imageSrc}
                alt={alt}
                fill
                sizes="240px"
                className="object-cover q-photo-grade"
                style={objectPosition ? { objectPosition } : undefined}
              />
              <div className="absolute inset-0 q-grain-overlay" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
