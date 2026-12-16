'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { MATERIALS } from '@/data/materials';
import { Diamond } from '@/components/ui/Diamond';
import { TransitionLink } from '@/components/motion/TransitionLink';
import { MessengerIcon } from '@/components/brand/SocialIcons';
import { getMessengerUrl } from '@/lib/messaging';
import { EASE_SETTLE, Reveal, TextReveal } from '@/components/ui/MotionPrimitives';

type GroupFilter =
  | 'All'
  | 'Solid Wood'
  | 'Upholstery'
  | 'Finishes & Laminates'
  | 'Metal & Hardware';

const GROUPS: GroupFilter[] = [
  'All',
  'Solid Wood',
  'Upholstery',
  'Finishes & Laminates',
  'Metal & Hardware',
];

export function MaterialsClient() {
  const [group, setGroup] = useState<GroupFilter>('All');
  const shouldReduce = useReducedMotion();

  const filtered =
    group === 'All' ? MATERIALS : MATERIALS.filter((m) => m.group === group);

  return (
    <div className="mx-auto max-w-[1560px] px-4 sm:px-8 lg:px-12 pt-24 sm:pt-32 pb-28">
      <header className="max-w-3xl pb-10 border-b border-[var(--q-line)]">
        <Reveal immediate y={12}>
          <p className="type-eyebrow text-grain mb-3">Woods &amp; Finishes</p>
        </Reveal>
        <h1 className="type-h2 text-ink mb-4">
          <TextReveal immediate delay={0.08}>
            Solid timber, textiles, and clean hardware.
          </TextReveal>
        </h1>
        <Reveal immediate delay={0.14} y={14}>
          <p className="type-body text-ink-muted">
            Below are the finish tones and upholstery textures visible across our recent builds.
            Exact species, stain recipes, and laminate sheets are matched per order—message us to
            view actual samples.
          </p>
        </Reveal>
      </header>

      <div className="flex flex-wrap gap-2 py-6 border-b border-[var(--q-line)]">
        {GROUPS.map((g) => {
          const active = group === g;
          return (
            <button
              key={g}
              type="button"
              onClick={() => setGroup(g)}
              className={`relative min-h-[44px] px-4 type-label border transition-colors cursor-pointer active:scale-[0.97] ${
                active
                  ? 'text-paper border-black-q'
                  : 'border-[var(--q-line)] bg-paper text-ink-muted hover:text-ink hover:border-black-q'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="materials-filter-active"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  className="absolute inset-0 bg-black-q"
                />
              )}
              <span className="relative z-10">{g}</span>
            </button>
          );
        })}
      </div>

      <motion.div layout className="pt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        <AnimatePresence mode="popLayout">
          {filtered.map((mat) => (
            <motion.article
              layout
              key={mat.slug}
              initial={shouldReduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease: EASE_SETTLE }}
              className="group border-[3px] border-black-q/15 hover:border-black-q bg-paper p-6 sm:p-7 space-y-6 transition-colors"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="h-24 w-24 shrink-0">
                  <Diamond framed bevel className="h-full w-full">
                    <div
                      className="h-full w-full"
                      style={{ backgroundColor: mat.swatchHex }}
                    />
                  </Diamond>
                </div>
                <span className="type-mono bg-mist border border-[var(--q-line)] text-ink px-2.5 py-1 text-right">
                  {mat.group.toUpperCase()}
                </span>
              </div>

              <div className="space-y-2.5">
                <h2 className="type-card text-ink">{mat.name}</h2>
                <p className="type-mono text-grain text-xs">{mat.origin}</p>
                <p className="text-sm text-ink-muted leading-relaxed">{mat.lightBehavior}</p>
                <p className="text-sm text-ink-muted pt-1">
                  <span className="type-mono text-ink">CARE: </span>
                  {mat.care}
                </p>
                <p className="type-mono text-[11px] text-ink-muted pt-1">{mat.confirmNote}</p>
              </div>

              <div className="pt-2 border-t border-[var(--q-line)] flex flex-wrap items-center justify-between gap-2">
                <TransitionLink
                  href={`/products?material=${mat.slug}`}
                  className="link-editorial type-label inline-flex min-h-[44px] items-center gap-1.5 text-grain"
                >
                  <span>Matching builds</span>
                  <span className="link-arrow" aria-hidden="true">→</span>
                </TransitionLink>

                <a
                  href={getMessengerUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="type-mono text-xs inline-flex min-h-[44px] items-center gap-1.5 text-ink hover:text-grain"
                >
                  <MessengerIcon className="h-3.5 w-3.5" />
                  <span>Ask for swatch</span>
                </a>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
