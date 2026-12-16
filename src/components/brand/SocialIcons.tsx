import React from 'react';

interface IconProps {
  className?: string;
}

export function MessengerIcon({ className = 'h-4 w-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="square"
      strokeLinejoin="miter"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 3C6.9 3 3 6.7 3 11.4c0 2.6 1.2 4.9 3.2 6.5V21l3.1-1.7c.9.2 1.8.4 2.7.4 5.1 0 9-3.7 9-8.3C21 6.7 17.1 3 12 3z" />
      <path d="M7.5 13.5l3.1-3.3 2.4 2.3 3.5-3.3-3.1 3.4-2.4-2.3-3.5 3.2z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function TikTokIcon({ className = 'h-4 w-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="square"
      strokeLinejoin="miter"
      className={className}
      aria-hidden="true"
    >
      <path d="M14 4v11.2a3.8 3.8 0 1 1-3.2-3.75" />
      <path d="M14 4c.9 2.4 2.7 3.9 5 4.2" />
    </svg>
  );
}

export function InstagramIcon({ className = 'h-4 w-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="square"
      strokeLinejoin="miter"
      className={className}
      aria-hidden="true"
    >
      <rect x="4" y="4" width="16" height="16" />
      <circle cx="12" cy="12" r="3.6" />
      <circle cx="17" cy="7" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function FacebookIcon({ className = 'h-4 w-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="square"
      strokeLinejoin="miter"
      className={className}
      aria-hidden="true"
    >
      <path d="M14 20v-7h3l.5-3H14V8.2c0-1 .3-1.7 1.8-1.7H18V4h-3c-2.8 0-4 1.6-4 4.1V10H8.5v3H11v7h3z" />
    </svg>
  );
}

export function ViberIcon({ className = 'h-4 w-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="square"
      strokeLinejoin="miter"
      className={className}
      aria-hidden="true"
    >
      <path d="M5 4h14v13H9l-4 3V4z" />
      <path d="M9.5 8.5c0 2.9 2.6 5.5 5.5 5.5l1.2-1.4-2-1.4-.9.9c-.9-.4-1.7-1.2-2.1-2.1l.9-.9-1.4-2-1.2 1.4z" />
    </svg>
  );
}
