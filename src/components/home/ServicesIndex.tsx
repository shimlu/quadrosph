'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { SERVICES, type ServiceItem } from '@/data/brand';
import { CursorPreview } from '@/components/motion/CursorPreview';
import { TransitionLink } from '@/components/motion/TransitionLink';
import { PreviewImage } from '@/components/ui/PreviewImage';
import { EASE_SETTLE, Reveal } from '@/components/ui/MotionPrimitives';

export function ServicesIndex() {
  const shouldReduce = useReducedMotion();
  const [hoveredService, setHoveredService] = useState<ServiceItem | null>(null);
  const [expandedSlug, setExpandedSlug] = useState<string | null>(SERVICES[0].slug);

  return (
    <section
      id="services"
      className="relative bg-mist text-ink py-20 sm:py-28 border-b border-[var(--q-line)]"
    >
      <CursorPreview
        active={hoveredService !== null}
        imageSrc={hoveredService?.previewImage ?? null}
        alt={hoveredService?.title ?? ''}
        objectPosition={hoveredService?.objectPosition}
      />

      <div className="mx-auto max-w-[1560px] px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[var(--q-line)]">
          <div className="space-y-3">
            <Reveal y={10}>
              <p className="type-eyebrow text-ink-muted">What we build</p>
            </Reveal>
            <h2 className="type-h2 text-ink">Seven workshop disciplines.</h2>
          </div>
          <p className="type-body text-ink-muted text-sm md:text-base max-w-[38ch]">
            Every piece is made to order in our workshop. Hover or tap a service to preview recent
            builds.
          </p>
        </div>

        <ul className="divide-y divide-[var(--q-line)]">
          {SERVICES.map((service) => {
            const isOpen = expandedSlug === service.slug;
            return (
              <li
                key={service.slug}
                onMouseEnter={() => setHoveredService(service)}
                onMouseLeave={() => setHoveredService(null)}
                className="group"
              >
                {/* Desktop Row */}
                <TransitionLink
                  href={service.href}
                  className="hidden lg:flex items-center justify-between gap-8 py-6 sm:py-7 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-4"
                >
                  <div className="flex items-baseline gap-7 min-w-0">
                    <span className="font-display text-sm tracking-[0.18em] text-ink-muted group-hover:text-grain transition-colors">
                      {service.index}
                    </span>
                    <span className="text-2xl xl:text-3xl font-medium tracking-tight text-ink group-hover:text-black-q transition-colors">
                      {service.title}
                    </span>
                  </div>

                  <div className="flex items-center gap-8 max-w-md justify-end">
                    <span className="text-sm text-ink-muted line-clamp-1 opacity-75 group-hover:opacity-100 transition-opacity">
                      {service.summary}
                    </span>
                    <span className="type-mono text-ink group-hover:text-grain shrink-0 transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </div>
                </TransitionLink>

                {/* Mobile & Tablet Accordion Row */}
                <div className="lg:hidden py-4">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setExpandedSlug(isOpen ? null : service.slug)}
                    className="flex w-full min-h-[48px] items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span
                        className={`font-display text-xs tracking-[0.18em] ${
                          isOpen ? 'text-grain' : 'text-ink-muted'
                        }`}
                      >
                        {service.index}
                      </span>
                      <span className="text-xl sm:text-2xl font-medium tracking-tight text-ink truncate">
                        {service.title}
                      </span>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-ink transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-grain' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={shouldReduce ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={shouldReduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.32, ease: EASE_SETTLE }}
                        className="overflow-hidden"
                      >
                        <div className="pt-3 pb-2 space-y-3">
                          <div className="relative aspect-[16/10] w-full overflow-hidden border-[3px] border-black-q bg-charcoal">
                            <PreviewImage
                              src={service.previewImage}
                              alt={service.title}
                              objectPosition={service.objectPosition}
                              sizes="(max-width: 1024px) 100vw, 480px"
                            />
                          </div>
                          <p className="text-sm text-ink-muted leading-relaxed">
                            {service.summary}
                          </p>
                          <TransitionLink
                            href={service.href}
                            className="link-editorial inline-flex min-h-[44px] items-center gap-2 type-label text-grain"
                          >
                            <span>Explore {service.title}</span>
                            <span className="link-arrow" aria-hidden="true">→</span>
                          </TransitionLink>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
