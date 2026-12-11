'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Menu, ArrowUpRight } from 'lucide-react';
import { SHOWROOM } from '@/data/showroom';
import { useQuote } from '@/components/providers/QuoteProvider';
import { EASE_SETTLE } from '@/components/ui/MotionPrimitives';

const OVERLAY_LINKS = [
  { href: '/products', label: 'Products' },
  { href: '/materials', label: 'Materials' },
  { href: '/spaces', label: 'Spaces' },
  { href: '/commission', label: 'Commission' },
  { href: '/designers', label: 'Workshop & Makers' },
  { href: '/showroom', label: 'Showroom' },
];

export function MobileThumbNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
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

  const isPdp =
    (pathname.startsWith('/products/') && pathname !== '/products') ||
    (pathname.startsWith('/collections/') && pathname !== '/collections');

  if (pathname.startsWith('/admin')) return null;

  return (
    <>
      {/* Thumb-zone bottom navigation pill (mobile only, hidden on PDP where sticky bar takes priority) */}
      {!isPdp && (
        <motion.div
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.2, ease: EASE_SETTLE }}
          className="fixed left-1/2 z-40 -translate-x-1/2 md:hidden"
          style={{ bottom: 'calc(16px + env(safe-area-inset-bottom))' }}
        >
          <div className="flex items-center gap-1 rounded-full bg-basalt px-2 py-1.5 text-chalk shadow-[0_-8px_32px_rgba(22,21,19,0.22)] border border-[rgba(244,242,237,0.16)]">
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex min-h-[44px] min-w-[44px] items-center gap-2 rounded-full px-4 type-label text-chalk active:scale-95 transition-transform"
              aria-expanded={open}
              aria-controls="mobile-nav-overlay"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
              <span>Menu</span>
            </button>
            <span className="h-4 w-px bg-[rgba(244,242,237,0.2)]" aria-hidden="true" />
            <button
              type="button"
              onClick={openDrawer}
              className="inline-flex min-h-[44px] items-center rounded-full px-4 type-label text-chalk-muted hover:text-chalk active:scale-95 transition-all"
            >
              Quote ({items.length})
            </button>
          </div>
        </motion.div>
      )}

      {/* Full-screen mobile navigation overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav-overlay"
            ref={overlayRef}
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-basalt text-chalk px-6 pt-6 pb-8 md:hidden overflow-y-auto"
            style={{ paddingBottom: 'calc(24px + env(safe-area-inset-bottom))' }}
          >
            <div className="flex items-center justify-between">
              <span className="type-mono text-chalk-muted">MERIDIAN WOODWORKS</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[var(--line-hairline-dark)] text-chalk active:scale-95 transition-transform"
                aria-label="Close navigation menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="my-8 flex flex-col gap-3">
              {OVERLAY_LINKS.map((link, idx) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 + idx * 0.05, duration: 0.45, ease: EASE_SETTLE }}
                >
                  <Link
                    href={link.href}
                    className="group flex items-center justify-between font-serif text-3xl font-light tracking-tight py-1.5 text-chalk hover:text-narra-dark transition-colors"
                  >
                    <span>{link.label}</span>
                    <span className="link-arrow text-lg opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true">
                      →
                    </span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="border-t border-[var(--line-hairline-dark)] pt-5 flex flex-col gap-3" data-theme="dark">
              <div className="flex items-center justify-between">
                <span className="type-mono text-chalk-muted">SHOWROOM</span>
                <a href={`tel:${SHOWROOM.phones[0].replace(/\s+/g, '')}`} className="type-mono text-chalk">
                  {SHOWROOM.phones[0]}
                </a>
              </div>
              <div className="grid grid-cols-2 gap-3 pt-1">
                <Link
                  href="/showroom#book"
                  className="btn-outline inline-flex min-h-[44px] items-center justify-center border border-[var(--line-hairline-dark)] px-4 type-label text-chalk"
                >
                  Book a Visit
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    openDrawer();
                  }}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 bg-chalk px-4 type-label text-timber hover:bg-limestone-soft active:scale-[0.985] transition-all"
                >
                  Quote ({items.length}) <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
