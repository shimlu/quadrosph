'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { StudioMark } from '@/components/brand/StudioMark';
import { useQuote } from '@/components/providers/QuoteProvider';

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

  useEffect(() => {
    const onScroll = () => {
      setPastTop(window.scrollY > 32);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  const darkSurface = isDarkHero && !pastTop;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
        darkSurface
          ? 'bg-gradient-to-b from-basalt/80 to-transparent text-chalk border-b border-transparent'
          : 'bg-limestone/95 text-timber border-b border-[var(--line-hairline)] backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-16 sm:h-20 max-w-[1560px] items-center justify-between px-4 sm:px-8 lg:px-12">
        <Link
          href="/"
          className="inline-flex items-center gap-3 min-h-[44px] pr-2 group"
          aria-label="Meridian Woodworks Home"
        >
          <StudioMark size={26} className="transition-transform duration-300 group-hover:scale-[1.03]" />
          <span className="font-sans text-xs sm:text-[13px] font-medium tracking-[0.14em] uppercase">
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
                className={`type-label py-2 transition-colors duration-200 ${
                  active
                    ? darkSurface
                      ? 'text-chalk underline underline-offset-8 decoration-narra-dark'
                      : 'text-timber underline underline-offset-8 decoration-narra'
                    : darkSurface
                      ? 'text-chalk/80 hover:text-chalk'
                      : 'text-ash hover:text-timber'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center">
          <button
            type="button"
            onClick={openDrawer}
            className={`type-label inline-flex items-center gap-2 min-h-[44px] px-2 transition-colors duration-200 cursor-pointer ${
              darkSurface ? 'text-chalk hover:text-narra-dark' : 'text-timber hover:text-narra'
            }`}
          >
            <span>Quote</span>
            <span className="type-mono opacity-80">({items.length})</span>
          </button>
        </div>
      </div>
    </header>
  );
}
