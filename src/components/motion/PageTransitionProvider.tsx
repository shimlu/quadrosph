'use client';

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { QuadrosMark } from '@/components/brand/QuadrosMark';
import { EASE_WEIGHT } from '@/components/ui/MotionPrimitives';

interface PageTransitionContextValue {
  navigate: (href: string) => void;
  isTransitioning: boolean;
}

const PageTransitionContext = createContext<PageTransitionContextValue | null>(null);

export function PageTransitionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const shouldReduce = useReducedMotion();
  const [covering, setCovering] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const safetyRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setCovering(false);
    if (safetyRef.current) {
      clearTimeout(safetyRef.current);
      safetyRef.current = null;
    }
  }, [pathname]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (safetyRef.current) clearTimeout(safetyRef.current);
    };
  }, []);

  const navigate = useCallback(
    (href: string) => {
      const targetPath = href.split('#')[0].split('?')[0] || '/';
      if (
        shouldReduce ||
        targetPath === pathname ||
        href.startsWith('/admin') ||
        href.startsWith('http') ||
        href.startsWith('#')
      ) {
        router.push(href);
        return;
      }

      if (timerRef.current) clearTimeout(timerRef.current);
      if (safetyRef.current) clearTimeout(safetyRef.current);

      setCovering(true);
      timerRef.current = setTimeout(() => {
        router.push(href);
      }, 280);

      safetyRef.current = setTimeout(() => {
        setCovering(false);
      }, 1100);
    },
    [pathname, router, shouldReduce]
  );

  return (
    <PageTransitionContext.Provider value={{ navigate, isTransitioning: covering }}>
      {children}

      <AnimatePresence>
        {covering && !shouldReduce && (
          <motion.div
            key="quadros-nav-cover"
            aria-hidden="true"
            initial={{
              clipPath: 'polygon(0% 100%, 0% 100%, 0% 100%, 0% 100%)',
            }}
            animate={{
              clipPath: [
                'polygon(0% 100%, 0% 100%, 0% 100%, 0% 100%)',
                'polygon(0% 100%, 100% 0%, 100% 100%, 0% 100%)',
                'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
              ],
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE_WEIGHT }}
            className="pointer-events-none fixed inset-0 z-[70] flex items-center justify-center bg-charcoal"
          >
            <motion.div
              animate={{ scale: [0.92, 1.06, 0.96] }}
              transition={{ duration: 0.65, repeat: Infinity, ease: 'easeInOut' }}
            >
              <QuadrosMark size={46} variant="mono-light" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransitionContext.Provider>
  );
}

export function usePageTransition() {
  return useContext(PageTransitionContext);
}
