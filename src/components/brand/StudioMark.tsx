import React from 'react';

interface StudioMarkProps {
  className?: string;
  size?: number;
}

/**
 * Generic geometric architectural mark for template preview.
 */
export function StudioMark({ className = '', size = 32 }: StudioMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="8" y="8" width="48" height="48" stroke="currentColor" strokeWidth="2.5" />
      <line x1="8" y1="32" x2="56" y2="32" stroke="currentColor" strokeWidth="2" />
      <line x1="32" y1="8" x2="32" y2="56" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

