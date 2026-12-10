'use client';

import React from 'react';
import { motion } from 'framer-motion';

export const EASE_SETTLE = [0.16, 1, 0.3, 1] as const;
export const EASE_WEIGHT = [0.65, 0, 0.35, 1] as const;

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  immediate?: boolean;
}

/**
 * Architectural fade + vertical settle reveal.
 */
export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 20,
  immediate = false,
}: RevealProps) {
  if (immediate) {
    return (
      <motion.div
        initial={{ opacity: 0, y }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay, ease: EASE_SETTLE }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay, ease: EASE_SETTLE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface TextRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

/**
 * Masked upward line/heading reveal.
 */
export function TextReveal({
  children,
  className = '',
  delay = 0,
  immediate = false,
}: TextRevealProps) {
  return (
    <span className={`block overflow-hidden ${className}`}>
      {immediate ? (
        <motion.span
          className="block"
          initial={{ y: '105%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          transition={{ duration: 0.75, delay, ease: EASE_SETTLE }}
        >
          {children}
        </motion.span>
      ) : (
        <motion.span
          className="block"
          initial={{ y: '105%', opacity: 0 }}
          whileInView={{ y: '0%', opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, delay, ease: EASE_SETTLE }}
        >
          {children}
        </motion.span>
      )}
    </span>
  );
}

interface StaggerGroupProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
}

/**
 * Container that staggers StaggerItem children as it enters the viewport.
 */
export function StaggerGroup({
  children,
  className = '',
  staggerDelay = 0.08,
}: StaggerGroupProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: React.ReactNode;
  className?: string;
}

export function StaggerItem({ children, className = '' }: StaggerItemProps) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 22 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.6, ease: EASE_SETTLE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

