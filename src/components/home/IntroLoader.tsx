'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { QuadrosMark } from '@/components/brand/QuadrosMark';
import { EASE_SETTLE, EASE_WEIGHT } from '@/components/ui/MotionPrimitives';

const INTRO_STORAGE_KEY = 'quadros-intro-seen';
const TAGLINE = 'PASSION CRAFTED, PRECISION CARVED.';

export function IntroLoader() {
  const shouldReduce = useReducedMotion();
  const [phase, setPhase] = useState<'idle' | 'playing' | 'exiting' | 'done'>('idle');
  const [typedCount, setTypedCount] = useState(0);

  useEffect(() => {
    if (shouldReduce) {
      setPhase('done');
      return;
    }

    try {
      if (sessionStorage.getItem(INTRO_STORAGE_KEY) === '1') {
        setPhase('done');
        return;
      }
      sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
    } catch {
      // sessionStorage unavailable
    }

    setPhase('playing');

    const exitTimer = setTimeout(() => {
      setPhase('exiting');
    }, 1550);

    const doneTimer = setTimeout(() => {
      setPhase('done');
    }, 2100);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, [shouldReduce]);

  useEffect(() => {
    if (phase !== 'playing') return;
    let frame = 0;
    const startDelay = setTimeout(() => {
      const iv = setInterval(() => {
        frame += 2;
        setTypedCount((prev) => {
          if (prev >= TAGLINE.length) {
            clearInterval(iv);
            return prev;
          }
          return Math.min(TAGLINE.length, frame);
        });
      }, 28);
      return () => clearInterval(iv);
    }, 520);

    return () => clearTimeout(startDelay);
  }, [phase]);

  if (phase === 'idle' || shouldReduce) {
    return null;
  }

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          key="quadros-intro-loader"
          aria-hidden="true"
          initial={{
            clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
          }}
          animate={
            phase === 'exiting'
              ? {
                  clipPath: [
                    'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
                    'polygon(100% 0%, 100% 0%, 100% 100%, 0% 100%)',
                    'polygon(100% 0%, 100% 0%, 100% 0%, 100% 0%)',
                  ],
                }
              : {
                  clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
                }
          }
          transition={{ duration: 0.55, ease: EASE_WEIGHT }}
          className={`fixed inset-0 z-[80] flex flex-col items-center justify-center bg-black-q text-paper px-6 ${
            phase === 'exiting' ? 'pointer-events-none' : ''
          }`}
        >
          {/* Subtle charcoal diagonal plane during exit wipe */}
          <div
            className="pointer-events-none absolute inset-0 q-diamond-pattern opacity-25"
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col items-center text-center gap-6">
            <QuadrosMark size={84} variant="mono-light" animate />

            <motion.p
              initial={{ letterSpacing: '0.6em', opacity: 0 }}
              animate={{ letterSpacing: '0.28em', opacity: 1 }}
              transition={{ duration: 0.75, delay: 0.4, ease: EASE_SETTLE }}
              className="font-display text-xl sm:text-2xl uppercase text-paper pl-[0.28em]"
            >
              QUADROS
            </motion.p>

            <p className="type-mono text-ash-q min-h-[1.5em] text-xs tracking-[0.16em]">
              {TAGLINE.slice(0, typedCount)}
              <span className="inline-block w-1.5 h-3.5 bg-grain-light ml-1 align-middle animate-pulse" />
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
