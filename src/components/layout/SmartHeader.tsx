'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { StudioMark } from '@/components/brand/StudioMark';
import { useQuote } from '@/components/providers/QuoteProvider';
import { EASE_SETTLE } from '@/components/ui/MotionPrimitives';

const NAV_LINKS = [
  { href: '/products', label: 'Products' },
  { href: '/materials', label: 'Materials' },
  { href: '/spaces', label: 'Spaces' },
  { href: '/commission', label: 'Commission' },
  { href: '/showroom', label: 'Showroom' },
];

export function SmartHeader() {
  const pathname = usePathname();
  const isDarkHero = pathname === '/' || pathname === '/showroom';
  const [pastTop, setPastTop] = useState(false);
  const { items, openDrawer } = useQuote();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setPastTop(window.scrollY > 32);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  const darkSurface = isDarkHero && !pastTop;

  if (pathname.startsWith('/admin')) return null;

  return (
    <motion.header
      initial={{ y: -12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: EASE_SETTLE }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        darkSurface
          ? 'bg-gradient-to-b from-basalt/80 to-transparent text-chalk border-b border-transparent'
          : 'bg-limestone/95 text-timber border-b border-[var(--line-hairline)] backdrop-blur-md shadow-[0_6px_28px_rgba(22,21,19,0.06)]'
      }`}
    >
      <div
        className={`mx-auto flex max-w-[1560px] items-center justify-between px-4 sm:px-8 lg:px-12 transition-[height] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          pastTop ? 'h-14 sm:h-16' : 'h-16 sm:h-20'
        }`}
      >
        <Link
          href="/"
          className="inline-flex items-center gap-3 min-h-[44px] pr-2 group"
          aria-label="Meridian Woodworks Home"
        >
          <StudioMark
            size={26}
            className="transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-active:scale-95"
          />
          <span className="font-sans text-xs sm:text-[13px] font-medium tracking-[0.14em] uppercase transition-opacity duration-200 group-hover:opacity-80">
            Meridian Woodworks
          </span>
        </Link>

        {/* Desktop primary navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7 lg:gap-9">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative type-label py-2 transition-colors duration-200 ${
                  active
                    ? darkSurface
                      ? 'text-chalk'
                      : 'text-timber'
                    : darkSurface
                      ? 'nav-link-underline text-chalk/80 hover:text-chalk'
                      : 'nav-link-underline text-ash hover:text-timber'
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="header-active-nav"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className={`absolute left-0 right-0 bottom-0 h-[1.5px] ${
                      darkSurface ? 'bg-narra-dark' : 'bg-narra'
                    }`}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center">
          <motion.button
            type="button"
            onClick={openDrawer}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.96 }}
            transition={{ duration: 0.2, ease: EASE_SETTLE }}
            className={`type-label inline-flex items-center gap-2 min-h-[40px] px-3.5 border transition-colors duration-200 cursor-pointer ${
              darkSurface
                ? 'border-chalk/25 text-chalk hover:border-narra-dark hover:bg-chalk/10'
                : 'border-[var(--line-hairline)] text-timber hover:border-narra hover:text-narra hover:bg-limestone-soft/70'
            }`}
          >
            <span>Quote</span>
            <span className="inline-flex overflow-hidden type-mono opacity-85">
              (
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={items.length}
                  initial={{ y: -8, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 8, opacity: 0 }}
                  transition={{ duration: 0.2, ease: EASE_SETTLE }}
                  className="inline-block"
                >
                  {items.length}
                </motion.span>
              </AnimatePresence>
              )
            </span>
          </motion.button>
        </div>
      </div>

      {/* Architectural scroll progress hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className={`h-[1.5px] w-full origin-left ${
          darkSurface ? 'bg-narra-dark' : 'bg-narra'
        }`}
      />
    </motion.header>
  );
}
