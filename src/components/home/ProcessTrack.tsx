'use client';

import React, { useRef } from 'react';
import {
  motion,
  type MotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { PROCESS_STEPS } from '@/data/brand';
import { Diamond } from '@/components/ui/Diamond';

function ProcessStepCard({
  step,
  index,
  total,
  progress,
}: {
  step: (typeof PROCESS_STEPS)[number];
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = Math.max(0, (index / total) - 0.12);
  const mid = Math.min(1, start + 0.18);
  const rotateY = useTransform(progress, [start, mid], [180, 0]);

  return (
    <article className="w-[340px] xl:w-[370px] shrink-0 border-[3px] border-black-q bg-paper p-7 flex flex-col justify-between gap-8 shadow-[8px_8px_0px_#0D0D0D]">
      <div className="flex items-center justify-between">
        <motion.div
          style={{ rotateY, transformPerspective: 600 }}
          className="h-14 w-14"
        >
          <Diamond bevel className="h-full w-full">
            <div className="h-full w-full bg-black-q text-paper flex items-center justify-center">
              <span className="font-display text-xs tracking-[0.16em]">
                {step.step}
              </span>
            </div>
          </Diamond>
        </motion.div>

        <span className="type-mono text-ink-muted">STEP {step.step} / 05</span>
      </div>

      <div className="space-y-2.5">
        <h3 className="type-card text-xl text-ink">{step.title}</h3>
        <p className="text-sm text-ink-muted leading-relaxed">{step.description}</p>
      </div>
    </article>
  );
}

export function ProcessTrack() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const shouldReduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const trackX = useTransform(scrollYProgress, [0.06, 0.92], ['0%', '-52%']);
  const lineScaleX = useTransform(scrollYProgress, [0.05, 0.9], [0.08, 1]);

  return (
    <section
      ref={sectionRef}
      className="relative bg-mist text-ink border-b border-[var(--q-line)]"
    >
      {/* Mobile / Tablet & Reduced Motion Vertical Stack */}
      <div className={`${shouldReduce ? 'block' : 'lg:hidden'} py-20 px-4 sm:px-8`}>
        <div className="mx-auto max-w-[1560px] space-y-10">
          <div className="space-y-3">
            <p className="type-eyebrow text-ink-muted">Our Process</p>
            <h2 className="type-h2 text-ink">From DM to delivery.</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {PROCESS_STEPS.map((step) => (
              <article
                key={step.step}
                className="border-[3px] border-black-q bg-paper p-6 space-y-5"
              >
                <div className="flex items-center justify-between">
                  <div className="h-12 w-12">
                    <Diamond bevel className="h-full w-full">
                      <div className="h-full w-full bg-black-q text-paper flex items-center justify-center">
                        <span className="font-display text-[11px]">{step.step}</span>
                      </div>
                    </Diamond>
                  </div>
                  <span className="type-mono text-ink-muted">STEP {step.step}</span>
                </div>
                <div className="space-y-1.5">
                  <h3 className="type-card text-ink">{step.title}</h3>
                  <p className="text-sm text-ink-muted leading-relaxed">{step.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Desktop Horizontal Scroll-Jacked Track */}
      {!shouldReduce && (
        <div className="hidden lg:block relative h-[230vh]">
          <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
            <div className="mx-auto w-full max-w-[1560px] px-12 space-y-12">
              <div className="flex items-end justify-between gap-8">
                <div className="space-y-3">
                  <p className="type-eyebrow text-ink-muted">Our Process</p>
                  <h2 className="type-h2 text-ink">From DM to delivery.</h2>
                </div>
                <p className="type-mono text-ink-muted">
                  FIVE CLEAR STEPS · NO GUESSWORK
                </p>
              </div>

              {/* Self-drawing progress connector line */}
              <div className="relative h-px w-full bg-[var(--q-line)]">
                <motion.div
                  style={{ scaleX: lineScaleX }}
                  className="absolute inset-y-0 left-0 w-full origin-left bg-grain h-[2px]"
                />
              </div>

              {/* Horizontal card track */}
              <div className="overflow-visible">
                <motion.div
                  style={{ x: trackX }}
                  className="flex items-stretch gap-7 will-change-transform pb-3"
                >
                  {PROCESS_STEPS.map((step, idx) => (
                    <ProcessStepCard
                      key={step.step}
                      step={step}
                      index={idx}
                      total={PROCESS_STEPS.length}
                      progress={scrollYProgress}
                    />
                  ))}
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
