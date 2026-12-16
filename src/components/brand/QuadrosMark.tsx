'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface QuadrosMarkProps {
  size?: number;
  className?: string;
  variant?: 'color' | 'mono-light' | 'mono-dark';
  animate?: boolean;
  hoverBevel?: boolean;
}

/**
 * Hand-built SVG recreation of the QUADROS isometric diamond-"q" block mark:
 * rotated square outline with lower-right "q" stem and two isometric bevel faces.
 */
export function QuadrosMark({
  size = 32,
  className = '',
  variant = 'color',
  animate = false,
  hoverBevel = false,
}: QuadrosMarkProps) {
  const shouldReduce = useReducedMotion();
  const runAnim = animate && !shouldReduce;

  const primaryStroke =
    variant === 'mono-light' ? '#F7F7F5' : '#0D0D0D';
  const bevelLight =
    variant === 'mono-light'
      ? '#A3A3A3'
      : variant === 'mono-dark'
        ? '#3A3A3A'
        : '#8A8A8A';
  const bevelDark =
    variant === 'mono-light'
      ? '#5C5C5C'
      : variant === 'mono-dark'
        ? '#1F1F1F'
        : '#4D4B4B';

  const easeSettle = [0.16, 1, 0.3, 1] as const;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 overflow-visible ${className}`}
      aria-hidden="true"
    >
      {/* Outer rotated square (diamond) */}
      <motion.path
        d="M 44.2 23.85 L 70.65 50.3 L 44.2 76.75 L 17.75 50.3 Z"
        stroke={primaryStroke}
        strokeWidth="7.15"
        strokeLinejoin="miter"
        strokeMiterlimit={4}
        initial={runAnim ? { pathLength: 0, opacity: 0 } : false}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={
          runAnim
            ? {
                pathLength: { duration: 0.9, ease: easeSettle },
                opacity: { duration: 0.2 },
              }
            : { duration: 0 }
        }
      />

      {/* Inner geometric lowercase "q" hook & extending stem */}
      <motion.path
        d="M 35.0 57.1 L 44.5 47.6 L 67.1 70.2"
        stroke={primaryStroke}
        strokeWidth="7.15"
        strokeLinecap="butt"
        strokeLinejoin="miter"
        strokeMiterlimit={4}
        initial={runAnim ? { pathLength: 0, opacity: 0 } : false}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={
          runAnim
            ? {
                pathLength: { duration: 0.55, delay: 0.45, ease: easeSettle },
                opacity: { duration: 0.15, delay: 0.45 },
              }
            : { duration: 0 }
        }
      />

      {/* Upper-right light-grey isometric bevel face */}
      <motion.path
        d="M 45.2 18.4 L 55.6 18.4 L 87.0 49.8 L 76.6 49.8 Z"
        fill={bevelLight}
        className={
          hoverBevel
            ? 'transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-[2px] group-hover:-translate-y-[2px]'
            : ''
        }
        initial={runAnim ? { opacity: 0, x: -7, y: -3 } : false}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={
          runAnim
            ? { duration: 0.35, delay: 0.85, ease: easeSettle }
            : { duration: 0 }
        }
      />

      {/* Lower-right dark-grey isometric bevel faces (split around protruding "q" tail) */}
      <motion.g
        className={
          hoverBevel
            ? 'transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-[2px] group-hover:translate-y-[2px]'
            : ''
        }
        initial={runAnim ? { opacity: 0, x: -6, y: 4 } : false}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={
          runAnim
            ? { duration: 0.35, delay: 1.05, ease: easeSettle }
            : { duration: 0 }
        }
      >
        <path
          d="M 76.6 50.8 L 87.0 50.8 L 70.7 66.7 L 65.5 61.5 Z"
          fill={bevelDark}
        />
        <path
          d="M 58.4 68.6 L 63.6 73.8 L 55.6 81.8 L 45.2 81.8 Z"
          fill={bevelDark}
        />
      </motion.g>
    </svg>
  );
}
