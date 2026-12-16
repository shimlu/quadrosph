'use client';

import React from 'react';
import Link, { type LinkProps } from 'next/link';
import { usePageTransition } from '@/components/motion/PageTransitionProvider';

type TransitionLinkProps = LinkProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps> & {
    children: React.ReactNode;
  };

/**
 * Link wrapper that plays the 45-degree charcoal cover-in wipe before navigating.
 */
export function TransitionLink({
  href,
  onClick,
  target,
  children,
  ...rest
}: TransitionLinkProps) {
  const ctx = usePageTransition();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (
      e.defaultPrevented ||
      target === '_blank' ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0
    ) {
      return;
    }

    const hrefStr = typeof href === 'string' ? href : href.pathname || '/';
    if (!hrefStr.startsWith('/') || hrefStr.startsWith('/admin')) {
      return;
    }

    if (ctx) {
      e.preventDefault();
      ctx.navigate(hrefStr);
    }
  };

  return (
    <Link href={href} onClick={handleClick} target={target} {...rest}>
      {children}
    </Link>
  );
}
