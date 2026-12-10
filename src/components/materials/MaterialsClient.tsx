'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { MATERIALS } from '@/data/materials';
import { EASE_SETTLE, Reveal, TextReveal } from '@/components/ui/MotionPrimitives';

type GroupFilter = 'All' | 'Timber' | 'Upholstery' | 'Metal & Glass';

export function MaterialsClient() {
  const [group, setGroup] = useState<GroupFilter>('All');

  const filtered =
    group === 'All' ? MATERIALS : MATERIALS.filter((m) => m.group === group);

  return (
    <div className="mx-auto max-w-[1560px] px-4 sm:px-8 lg:px-12 pt-24 sm:pt-32 pb-28">
      <header className="max-w-3xl pb-10 border-b border-[var(--line-hairline)]">
        <Reveal immediate y={12}>
          <p className="type-mono text-ash uppercase mb-3">Material Library</p>
        </Reveal>
        <h1 className="type-h2 text-timber mb-4">
          <TextReveal immediate delay={0.08}>
            Wood, weave, and structural metal.
          </TextReveal>
        </h1>
        <Reveal immediate delay={0.18} y={14}>
          <p className="type-body text-ash">
            Every material is chosen for how it ages in natural daylight—seasoned hardwoods rubbed in satin oil, breathable linen weaves, and matte steel bases.
          </p>
        </Reveal>
      </header>

      <div className="flex flex-wrap gap-2 py-6 border-b border-[var(--line-hairline)]">
        {(['All', 'Timber', 'Upholstery', 'Metal & Glass'] as GroupFilter[]).map((g) => {
          const active = group === g;
          return (
            <button
              key={g}
              type="button"
              onClick={() => setGroup(g)}
              className={`relative min-h-[44px] px-4 type-label border transition-colors cursor-pointer active:scale-[0.97] ${
                active
                  ? 'text-chalk border-basalt'
                  : 'border-[var(--line-hairline)] text-ash hover:text-timber hover:border-timber/40'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="materials-filter-active"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  className="absolute inset-0 bg-basalt"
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
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease: EASE_SETTLE }}
              className="group border-b border-[var(--line-hairline)] pb-8 space-y-4"
            >
              <div
                className="aspect-square w-full border border-[var(--line-hairline)] flex items-end p-5 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.015]"
                style={{ backgroundColor: mat.swatchHex }}
              >
                <span className="type-mono bg-limestone/90 text-timber px-2.5 py-1">
                  {mat.group.toUpperCase()}
                </span>
              </div>
              <div className="space-y-2">
                <h2 className="type-card text-timber">{mat.name}</h2>
                <p className="type-mono text-ash">Origin: {mat.origin}</p>
                <p className="text-sm text-timber/90 leading-relaxed">{mat.lightBehavior}</p>
                <p className="text-sm text-ash">
                  <span className="type-mono text-timber">CARE: </span>
                  {mat.care}
                </p>
              </div>
              <div className="pt-1">
                <Link
                  href={`/products?material=${mat.slug}`}
                  className="link-editorial type-label inline-flex min-h-[44px] items-center gap-1.5 text-narra"
                >
                  <span>Pieces in {mat.name}</span>
                  <span className="link-arrow" aria-hidden="true">→</span>
                </Link>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
