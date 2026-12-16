'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { OpenFrameDatum } from '@/components/ui/OpenFrameDatum';
import { TransitionLink } from '@/components/motion/TransitionLink';

const CLIP_DIAMOND =
  'polygon(50% 0%, 50% 0%, 100% 50%, 100% 50%, 50% 100%, 50% 100%, 0% 50%, 0% 50%)';
const CLIP_OCTAGON =
  'polygon(18% 0%, 82% 0%, 100% 18%, 100% 82%, 82% 100%, 18% 100%, 0% 82%, 0% 18%)';
const CLIP_RECT =
  'polygon(0% 0%, 100% 0%, 100% 0%, 100% 100%, 100% 100%, 0% 100%, 0% 100%, 0% 0%)';

const SPEC_CALLOUTS = [
  { label: 'SOLID SLAB', detail: 'Single-piece organic grain' },
  { label: 'CUSTOM LENGTH', detail: 'Cut to seat 4 to 12+' },
  { label: 'STEEL OR WOOD BASE', detail: 'Trestle timber or matte steel' },
];

export function LiveEdgeSpotlight() {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const clipPath = useTransform(
    scrollYProgress,
    [0.05, 0.42, 0.78],
    [CLIP_DIAMOND, CLIP_OCTAGON, CLIP_RECT]
  );

  const step1Opacity = useTransform(scrollYProgress, [0, 0.14, 0.34, 0.42], [1, 1, 0.25, 0.15]);
  const step2Opacity = useTransform(scrollYProgress, [0.24, 0.42, 0.62, 0.72], [0.15, 1, 1, 0.2]);
  const step3Opacity = useTransform(scrollYProgress, [0.58, 0.76, 1], [0.15, 1, 1]);

  const calloutX1 = useTransform(scrollYProgress, [0.1, 0.3], [-24, 0]);
  const calloutX2 = useTransform(scrollYProgress, [0.35, 0.55], [24, 0]);
  const calloutX3 = useTransform(scrollYProgress, [0.55, 0.75], [-24, 0]);

  return (
    <section
      ref={containerRef}
      data-theme="dark"
      className="relative bg-black-q text-paper q-section-cut-top"
    >
      {/* Mobile / Tablet & Reduced Motion Static Stacked Layout */}
      <div className={`${shouldReduce ? 'block' : 'lg:hidden'} py-20 px-4 sm:px-8 space-y-10`}>
        <div className="mx-auto max-w-3xl space-y-8">
          <div className="space-y-2">
            <p className="type-eyebrow text-grain-light">Live Edge Spotlight</p>
            <h2 className="type-h2 text-paper">
              One slab. One-of-a-kind grain. Built to your table size.
            </h2>
          </div>

          <OpenFrameDatum
            theme="dark"
            dimensionsLabel="LIVE EDGE SLAB"
            finishLabel="MADE TO MEASURE"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden border-[3px] border-paper/20 bg-charcoal">
              <Image
                src="/images/quadros/dining-sets/live-edge-dining-set-curved-armchairs.jpg"
                alt="Live-edge solid wood dining table with curved solid-wood armchairs"
                fill
                sizes="100vw"
                className="object-cover q-photo-grade"
              />
              <div className="pointer-events-none absolute inset-0 q-grain-overlay" />
            </div>
          </OpenFrameDatum>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {SPEC_CALLOUTS.map((spec) => (
              <div
                key={spec.label}
                className="border border-[var(--q-line-dark)] bg-graphite p-4 space-y-1"
              >
                <p className="type-mono text-grain-light">{spec.label}</p>
                <p className="text-sm text-paper/85">{spec.detail}</p>
              </div>
            ))}
          </div>

          <div>
            <TransitionLink
              href="/products/single-slab-live-edge-table"
              className="btn-primary-light inline-flex min-h-[48px] items-center justify-center px-6 type-label"
            >
              Inspect live-edge dining set →
            </TransitionLink>
          </div>
        </div>
      </div>

      {/* Desktop Pinned 250vh Scroll Story */}
      {!shouldReduce && (
        <div className="hidden lg:block relative h-[250vh]">
          <div className="sticky top-0 h-screen flex items-center overflow-hidden">
            <div className="mx-auto w-full max-w-[1560px] px-12 grid grid-cols-12 gap-12 items-center">
              {/* Left 7 cols: Morphing Diamond -> Rectangle Slab Frame */}
              <div className="col-span-7">
                <OpenFrameDatum
                  theme="dark"
                  dimensionsLabel="LIVE EDGE SERIES"
                  finishLabel="SOLID SLAB · CUSTOM MEASUREMENTS"
                >
                  <motion.div
                    style={{ clipPath }}
                    className="relative aspect-[16/11] w-full overflow-hidden bg-charcoal will-change-[clip-path]"
                  >
                    <Image
                      src="/images/quadros/dining-sets/live-edge-dining-set-curved-armchairs.jpg"
                      alt="Single-slab live-edge solid wood table paired with curved solid-wood armchairs"
                      fill
                      sizes="56vw"
                      className="object-cover q-photo-grade"
                    />
                    <div className="pointer-events-none absolute inset-0 q-grain-overlay" />
                  </motion.div>
                </OpenFrameDatum>
              </div>

              {/* Right 5 cols: Fading Copy Steps + Leader Spec Callouts */}
              <div className="col-span-5 space-y-8">
                <p className="type-eyebrow text-grain-light">Live Edge Spotlight</p>

                <div className="space-y-4">
                  <motion.p
                    style={{ opacity: step1Opacity }}
                    className="font-sans text-3xl xl:text-4xl font-medium tracking-tight text-paper"
                  >
                    One slab.
                  </motion.p>
                  <motion.p
                    style={{ opacity: step2Opacity }}
                    className="font-sans text-3xl xl:text-4xl font-medium tracking-tight text-paper"
                  >
                    One-of-a-kind grain.
                  </motion.p>
                  <motion.p
                    style={{ opacity: step3Opacity }}
                    className="font-sans text-3xl xl:text-4xl font-medium tracking-tight text-grain-light"
                  >
                    Built to your table size.
                  </motion.p>
                </div>

                <div className="space-y-3 pt-2 border-t border-[var(--q-line-dark)]">
                  <motion.div
                    style={{ x: calloutX1 }}
                    className="flex items-center gap-3 type-mono"
                  >
                    <span className="h-px w-8 bg-grain-light" aria-hidden="true" />
                    <span className="text-paper">{SPEC_CALLOUTS[0].label}</span>
                    <span className="text-ash-q">— {SPEC_CALLOUTS[0].detail}</span>
                  </motion.div>
                  <motion.div
                    style={{ x: calloutX2 }}
                    className="flex items-center gap-3 type-mono"
                  >
                    <span className="h-px w-8 bg-grain-light" aria-hidden="true" />
                    <span className="text-paper">{SPEC_CALLOUTS[1].label}</span>
                    <span className="text-ash-q">— {SPEC_CALLOUTS[1].detail}</span>
                  </motion.div>
                  <motion.div
                    style={{ x: calloutX3 }}
                    className="flex items-center gap-3 type-mono"
                  >
                    <span className="h-px w-8 bg-grain-light" aria-hidden="true" />
                    <span className="text-paper">{SPEC_CALLOUTS[2].label}</span>
                    <span className="text-ash-q">— {SPEC_CALLOUTS[2].detail}</span>
                  </motion.div>
                </div>

                <div className="pt-2">
                  <TransitionLink
                    href="/products/single-slab-live-edge-table"
                    className="btn-primary-light inline-flex min-h-[48px] items-center justify-center px-6 type-label"
                  >
                    See live-edge build →
                  </TransitionLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
