'use client';

import React from 'react';

interface BevelHoverProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Flyer-inspired architectural card hover:
 * Reveals a crisp 3px black frame and subtle isometric grey bevel offset on the right/bottom edges.
 */
export function BevelHover({ children, className = '' }: BevelHoverProps) {
  return (
    <div className={`relative group/bevel ${className}`}>
      {/* Right light-grey bevel strip */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1.5 -right-2 bottom-2 w-2 bg-ash-q opacity-0 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/bevel:opacity-100 group-hover/bevel:translate-x-0 -translate-x-1 hidden sm:block"
        style={{ clipPath: 'polygon(0 0, 100% 8px, 100% 100%, 0 calc(100% - 8px))' }}
      />
      {/* Bottom dark-steel bevel strip */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1.5 right-0 -bottom-2 h-2 bg-steel opacity-0 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/bevel:opacity-100 group-hover/bevel:translate-y-0 -translate-y-1 hidden sm:block"
        style={{ clipPath: 'polygon(0 0, 100% 0, calc(100% + 8px) 100%, 8px 100%)' }}
      />
      <div className="relative border-[3px] border-transparent transition-colors duration-300 group-hover/bevel:border-black-q">
        {children}
      </div>
    </div>
  );
}
