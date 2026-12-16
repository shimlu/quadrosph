'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { motion, useReducedMotion } from 'framer-motion';
import { QuadrosMark } from '@/components/brand/QuadrosMark';
import { EASE_SETTLE, EASE_WEIGHT } from '@/components/ui/MotionPrimitives';

export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const shouldReduce = useReducedMotion();

  if (shouldReduce || pathname.startsWith('/admin')) {
    return <>{children}</>;
  }

  return (
    <div className="relative">
      {/* 45-degree diagonal charcoal sweep reveal */}
      <motion.div
        aria-hidden="true"
        initial={{
          clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
          opacity: 1,
        }}
        animate={{
          clipPath: [
            'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
            'polygon(0% 0%, 100% 0%, 0% 100%, 0% 0%)',
            'polygon(0% 0%, 0% 0%, 0% 0%, 0% 0%)',
          ],
          opacity: [1, 1, 0],
        }}
        transition={{ duration: 0.6, ease: EASE_WEIGHT }}
        className="pointer-events-none fixed inset-0 z-[65] flex items-center justify-center bg-charcoal"
      >
        <motion.div
          initial={{ scale: 1, opacity: 1 }}
          animate={{ scale: 0.8, opacity: 0 }}
          transition={{ duration: 0.35, ease: EASE_WEIGHT }}
        >
          <QuadrosMark size={44} variant="mono-light" />
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.08, ease: EASE_SETTLE }}
      >
        {children}
      </motion.div>
    </div>
  );
}
