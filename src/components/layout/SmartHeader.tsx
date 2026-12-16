'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { QuadrosMark } from '@/components/brand/QuadrosMark';
import { TransitionLink } from '@/components/motion/TransitionLink';
import { useQuote } from '@/components/providers/QuoteProvider';
import { EASE_SETTLE } from '@/components/ui/MotionPrimitives';

const NAV_LINKS = [
  { href: '/products', label: 'Furniture' },
  { href: '/#services', label: 'Services' },
  { href: '/spaces', label: 'Projects' },
  { href: '/materials', label: 'Woods' },
  { href: '/about', label: 'About' },
];

export function SmartHeader() {
  const pathname = usePathname();
  const shouldReduce = useReducedMotion();
  const isDarkHero =
    pathname === '/products' || pathname === '/showroom' || pathname === '/about';
  const [pastTop, setPastTop] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastYRef = useRef(0);
  const { items, openDrawer } = useQuote();

  const { scrollY, scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setPastTop(latest > 32);
    if (shouldReduce) {
      setHidden(false);
      return;
    }
    const delta = latest - lastYRef.current;
    if (latest > 140 && delta > 8) {
      setHidden(true);
    } else if (delta < -6 || latest <= 100) {
      setHidden(false);
    }
    lastYRef.current = latest;
  });

  useEffect(() => {
    setHidden(false);
  }, [pathname]);

  const darkSurface = isDarkHero && !pastTop;

  if (pathname.startsWith('/admin')) return null;

  return (
    <motion.header
      initial={shouldReduce ? false : { y: -12, opacity: 0 }}
      animate={{ y: hidden ? '-105%' : '0%', opacity: 1 }}
      transition={{ duration: 0.35, ease: EASE_SETTLE }}
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
        darkSurface
          ? 'bg-gradient-to-b from-black-q/85 to-transparent text-paper border-b border-transparent'
          : 'bg-mist/95 text-ink border-b border-[var(--q-line)] backdrop-blur-md shadow-[0_6px_28px_rgba(13,13,13,0.06)]'
      }`}
    >
      <div
        className={`mx-auto flex max-w-[1560px] items-center justify-between px-4 sm:px-8 lg:px-12 transition-[height] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          pastTop ? 'h-14 sm:h-16' : 'h-16 sm:h-20'
        }`}
      >
        <TransitionLink
          href="/"
          className="inline-flex items-center gap-3 min-h-[44px] pr-2 group"
          aria-label="QUADROS Woodworks & Custom Furniture Home"
        >
          <QuadrosMark
            size={28}
            variant={darkSurface ? 'mono-light' : 'color'}
            hoverBevel
            className="transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-active:scale-95"
          />
          <span className="font-display text-xs sm:text-[13px] tracking-[0.22em] uppercase transition-opacity duration-200 group-hover:opacity-80">
            QUADROS
          </span>
        </TransitionLink>

        {/* Desktop primary navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7 lg:gap-9">
          {NAV_LINKS.map((item) => {
            const active =
              item.href === '/#services'
                ? false
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <TransitionLink
                key={item.href}
                href={item.href}
                className={`relative type-label py-2 transition-colors duration-200 ${
                  active
                    ? darkSurface
                      ? 'text-paper'
                      : 'text-ink'
                    : darkSurface
                      ? 'nav-link-underline text-paper/80 hover:text-paper'
                      : 'nav-link-underline text-ink-muted hover:text-ink'
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="header-active-nav"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className={`absolute left-0 right-0 bottom-0 h-[1.5px] ${
                      darkSurface ? 'bg-grain-light' : 'bg-grain'
                    }`}
                  />
                )}
              </TransitionLink>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center">
          <button
            type="button"
            onClick={openDrawer}
            className={`type-label inline-flex items-center gap-2.5 min-h-[42px] px-4 cursor-pointer ${
              darkSurface ? 'btn-primary-light' : 'btn-primary'
            }`}
          >
            <span>Free Quote</span>
            <span
              className={`inline-flex min-w-[20px] h-5 items-center justify-center px-1 type-mono text-[11px] ${
                darkSurface ? 'bg-black-q text-paper' : 'bg-charcoal text-paper'
              }`}
            >
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={items.length}
                  initial={shouldReduce ? false : { y: -8, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={shouldReduce ? undefined : { y: 8, opacity: 0 }}
                  transition={{ duration: 0.2, ease: EASE_SETTLE }}
                  className="inline-block"
                >
                  {items.length}
                </motion.span>
              </AnimatePresence>
            </span>
          </button>
        </div>
      </div>

      {/* Grain-colored scroll progress hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className={`h-[2px] w-full origin-left ${
          darkSurface ? 'bg-grain-light' : 'bg-grain'
        }`}
      />
    </motion.header>
  );
}
