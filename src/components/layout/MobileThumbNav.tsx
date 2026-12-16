'use client';

import React, { useState, useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X, Menu, ArrowUpRight } from 'lucide-react';
import { BRAND } from '@/data/brand';
import { QuadrosMark } from '@/components/brand/QuadrosMark';
import { MessengerIcon } from '@/components/brand/SocialIcons';
import { TransitionLink } from '@/components/motion/TransitionLink';
import { useQuote } from '@/components/providers/QuoteProvider';
import { getMessengerUrl } from '@/lib/messaging';
import { EASE_SETTLE } from '@/components/ui/MotionPrimitives';

const OVERLAY_LINKS = [
  { num: '01', href: '/products', label: 'Furniture' },
  { num: '02', href: '/#services', label: 'Services' },
  { num: '03', href: '/spaces', label: 'Projects' },
  { num: '04', href: '/materials', label: 'Woods & Finishes' },
  { num: '05', href: '/commission', label: 'Custom Order' },
  { num: '06', href: '/about', label: 'The Workshop' },
  { num: '07', href: '/showroom', label: 'Visit & Contact' },
];

export function MobileThumbNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const shouldReduce = useReducedMotion();
  const overlayRef = useRef<HTMLDivElement>(null);
  const { items, openDrawer } = useQuote();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const isPdp = pathname.startsWith('/products/') && pathname !== '/products';

  if (pathname.startsWith('/admin')) return null;

  return (
    <>
      {/* Sharp monochrome thumb-zone bottom bar (mobile only) */}
      {!isPdp && (
        <motion.div
          initial={shouldReduce ? false : { y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.15, ease: EASE_SETTLE }}
          className="fixed left-1/2 z-40 -translate-x-1/2 md:hidden"
          style={{ bottom: 'calc(16px + env(safe-area-inset-bottom))' }}
        >
          <div className="flex items-center gap-1 bg-black-q px-2 py-1.5 text-paper shadow-[0_-8px_32px_rgba(13,13,13,0.3)] border border-[var(--q-line-dark)]">
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex min-h-[44px] min-w-[44px] items-center gap-2 px-4 type-label text-paper active:scale-95 transition-transform cursor-pointer"
              aria-expanded={open}
              aria-controls="mobile-nav-overlay"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
              <span>Menu</span>
            </button>
            <span className="h-5 w-px bg-[var(--q-line-dark)]" aria-hidden="true" />
            <button
              type="button"
              onClick={openDrawer}
              className="inline-flex min-h-[44px] items-center gap-1.5 px-4 type-label text-paper hover:text-grain-light active:scale-95 transition-all cursor-pointer"
            >
              <span>Free Quote</span>
              <span className="type-mono text-grain-light">({items.length})</span>
            </button>
          </div>
        </motion.div>
      )}

      {/* Full-screen black mobile navigation sheet with diamond backdrop */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav-overlay"
            ref={overlayRef}
            data-lenis-prevent
            data-theme="dark"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={shouldReduce ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduce ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-black-q text-paper px-6 pt-6 pb-8 md:hidden overflow-y-auto"
            style={{ paddingBottom: 'calc(24px + env(safe-area-inset-bottom))' }}
          >
            <div
              className="pointer-events-none absolute inset-0 q-diamond-pattern opacity-40"
              aria-hidden="true"
            />

            <div className="relative z-10 flex items-center justify-between border-b border-[var(--q-line-dark)] pb-4">
              <div className="inline-flex items-center gap-3">
                <QuadrosMark size={24} variant="mono-light" />
                <span className="font-display text-xs tracking-[0.24em] text-paper uppercase">
                  QUADROS
                </span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[var(--q-line-dark)] text-paper active:scale-95 transition-transform cursor-pointer"
                aria-label="Close navigation menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="relative z-10 my-6 flex flex-col gap-2.5">
              {OVERLAY_LINKS.map((link, idx) => (
                <motion.div
                  key={link.href}
                  initial={shouldReduce ? false : { opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: shouldReduce ? 0 : 0.05 + idx * 0.045,
                    duration: 0.4,
                    ease: EASE_SETTLE,
                  }}
                >
                  <TransitionLink
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="group flex items-baseline justify-between py-2 border-b border-[rgba(247,247,245,0.08)] text-paper hover:text-grain-light transition-colors"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-display text-[11px] tracking-[0.2em] text-grain-light">
                        {link.num}
                      </span>
                      <span className="font-sans text-2xl font-medium tracking-tight">
                        {link.label}
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-ash-q group-hover:text-grain-light transition-colors" />
                  </TransitionLink>
                </motion.div>
              ))}
            </nav>

            <div className="relative z-10 border-t border-[var(--q-line-dark)] pt-5 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="type-mono text-ash-q">CALL / VIBER</span>
                <a href={BRAND.phoneHref} className="type-mono text-paper hover:text-grain-light">
                  {BRAND.phone}
                </a>
              </div>
              <div className="grid grid-cols-2 gap-3 pt-1">
                <a
                  href={getMessengerUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary-light inline-flex min-h-[46px] items-center justify-center gap-2 px-3 type-label"
                >
                  <MessengerIcon className="h-4 w-4" />
                  <span>Messenger</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    openDrawer();
                  }}
                  className="inline-flex min-h-[46px] items-center justify-center gap-1.5 border border-[var(--q-line-dark)] bg-charcoal px-3 type-label text-paper hover:border-paper active:scale-[0.985] transition-all cursor-pointer"
                >
                  <span>Quote ({items.length})</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
