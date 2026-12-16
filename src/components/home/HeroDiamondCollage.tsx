'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { BRAND } from '@/data/brand';
import { SplitText } from '@/components/motion/SplitText';
import { TransitionLink } from '@/components/motion/TransitionLink';
import { Diamond } from '@/components/ui/Diamond';
import { EASE_SETTLE } from '@/components/ui/MotionPrimitives';
import { useQuote } from '@/components/providers/QuoteProvider';

interface CollageTile {
  src: string;
  alt: string;
  objectPosition?: string;
  positionClass: string;
  sizeClass: string;
  speed: number;
  offsetFrom: { x: number; y: number };
  priority?: boolean;
}

const COLLAGE_TILES: CollageTile[] = [
  {
    src: '/images/quadros/dining-sets/live-edge-dining-set-curved-armchairs.jpg',
    alt: 'Live-edge solid wood dining table with curved armchairs and cushioned seats',
    positionClass: 'top-[6%] left-[20%] sm:left-[23%] z-20',
    sizeClass: 'h-[200px] w-[200px] sm:h-[250px] sm:w-[250px] lg:h-[285px] lg:w-[285px]',
    speed: -24,
    offsetFrom: { x: -30, y: -26 },
    priority: true,
  },
  {
    src: '/images/quadros/panel-doors/pivot-panel-door-storefront.jpg',
    alt: 'Horizontal-grooved solid wood pivot door set in a black steel storefront frame',
    objectPosition: '58% 42%',
    positionClass: 'top-[4%] right-[2%] sm:right-[4%] z-10',
    sizeClass: 'h-[145px] w-[145px] sm:h-[180px] sm:w-[180px] lg:h-[205px] lg:w-[205px]',
    speed: 32,
    offsetFrom: { x: 34, y: -24 },
  },
  {
    src: '/images/quadros/upholstery/curved-velvet-lounge-sofa.jpg',
    alt: 'Custom serpentine three-tier blush velvet lounge sofa in a commercial interior',
    positionClass: 'top-[40%] left-[2%] sm:left-[4%] z-10',
    sizeClass: 'h-[150px] w-[150px] sm:h-[185px] sm:w-[185px] lg:h-[210px] lg:w-[210px]',
    speed: 26,
    offsetFrom: { x: -36, y: 20 },
  },
  {
    src: '/images/quadros/bed-frames/solid-wood-bunk-bed-golden-hour.jpg',
    alt: 'Solid wood double-deck bunk bed frame built with guardrails and integrated ladder',
    positionClass: 'bottom-[4%] left-[26%] sm:left-[29%] z-20',
    sizeClass: 'h-[160px] w-[160px] sm:h-[195px] sm:w-[195px] lg:h-[225px] lg:w-[225px]',
    speed: -18,
    offsetFrom: { x: 18, y: 36 },
  },
  {
    src: '/images/quadros/dining-sets/fluted-pedestal-dining-set-terracotta.jpg',
    alt: 'Fluted cylindrical pedestal dining table paired with terracotta upholstered chairs',
    positionClass: 'bottom-[14%] right-[2%] sm:right-[6%] z-10',
    sizeClass: 'h-[135px] w-[135px] sm:h-[165px] sm:w-[165px] lg:h-[190px] lg:w-[190px]',
    speed: 38,
    offsetFrom: { x: 36, y: 30 },
  },
];

function ParallaxDiamondTile({
  tile,
  index,
  scrollYProgress,
  reduced,
}: {
  tile: CollageTile;
  index: number;
  scrollYProgress: ReturnType<typeof useScroll>['scrollYProgress'];
  reduced: boolean;
}) {
  const y = useTransform(scrollYProgress, [0, 1], [0, tile.speed]);

  return (
    <motion.div
      style={reduced ? undefined : { y }}
      initial={
        reduced
          ? false
          : {
              opacity: 0,
              scale: 0.9,
              x: tile.offsetFrom.x,
              y: tile.offsetFrom.y,
            }
      }
      animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
      transition={{
        duration: 0.72,
        delay: 0.12 + index * 0.08,
        ease: EASE_SETTLE,
      }}
      whileHover={reduced ? undefined : { y: -8, scale: 1.03 }}
      className={`absolute ${tile.positionClass} ${tile.sizeClass} group transition-shadow`}
    >
      <Diamond
        framed
        bevel
        className="h-full w-full transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
      >
        <div className="relative h-full w-full bg-charcoal">
          <Image
            src={tile.src}
            alt={tile.alt}
            fill
            priority={tile.priority}
            sizes="(max-width: 640px) 200px, (max-width: 1024px) 250px, 290px"
            style={tile.objectPosition ? { objectPosition: tile.objectPosition } : undefined}
            className="object-cover q-photo-grade transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 q-grain-overlay" />
        </div>
      </Diamond>
    </motion.div>
  );
}

export function HeroDiamondCollage() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduce = Boolean(useReducedMotion());
  const { openDrawer } = useQuote();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const clusterRotate = useTransform(scrollYProgress, [0, 1], [0, 2]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-mist text-ink pt-24 sm:pt-28 lg:pt-32 pb-12 sm:pb-16"
    >
      {/* Subtle 45-degree background drafting grid */}
      <div
        className="pointer-events-none absolute inset-0 q-diamond-pattern-light opacity-70"
        aria-hidden="true"
      />

      {/* Charcoal angled flyer slab sliding in from left */}
      <motion.div
        aria-hidden="true"
        initial={shouldReduce ? false : { x: -80, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: EASE_SETTLE }}
        className="pointer-events-none absolute top-16 left-0 w-[86%] sm:w-[48%] lg:w-[44%] h-[360px] sm:h-[430px] bg-charcoal"
        style={{
          clipPath: 'polygon(0 0, 100% 0, calc(100% - 76px) 100%, 0 100%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1560px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left 5 cols: Editorial statement & primary CTAs */}
          <div className="lg:col-span-5 space-y-6 sm:space-y-7 pt-4 sm:pt-6">
            <motion.div
              initial={shouldReduce ? false : { opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, ease: EASE_SETTLE }}
              className="inline-flex items-center gap-3 bg-black-q text-paper px-3.5 py-2"
            >
              <span className="h-2 w-2 rotate-45 bg-grain-light shrink-0" aria-hidden="true" />
              <span className="type-eyebrow text-[10px] tracking-[0.22em]">
                WOODWORKS &amp; CUSTOM FURNITURE · PH
              </span>
            </motion.div>

            {/* Crisp off-white architectural card plane overlapping charcoal slab for AA contrast */}
            <div className="relative bg-mist/95 border-[3px] border-black-q p-6 sm:p-8 shadow-[10px_10px_0px_#2B2B2B]">
              <h1 className="type-hero text-ink">
                <SplitText text="Passion crafted," delay={0.05} stagger={0.05} />
                <br />
                <SplitText text="precision carved." delay={0.22} stagger={0.05} />
              </h1>

              <motion.p
                initial={shouldReduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.32, ease: EASE_SETTLE }}
                className="mt-5 type-body text-ink-muted"
              >
                Made-to-order solid-wood furniture, modular cabinets, doors and full interior
                fit-outs — built to your space, your size, your style.
              </motion.p>

              <motion.div
                initial={shouldReduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.42, ease: EASE_SETTLE }}
                className="mt-7 flex flex-wrap items-center gap-4 sm:gap-5"
              >
                <button
                  type="button"
                  onClick={openDrawer}
                  className="btn-primary inline-flex min-h-[50px] items-center justify-center px-6 type-label cursor-pointer"
                >
                  Get a free quote
                </button>

                <TransitionLink
                  href="/spaces"
                  className="link-editorial inline-flex min-h-[44px] items-center gap-2 type-label text-ink hover:text-grain"
                >
                  <span>See our work</span>
                  <span className="link-arrow" aria-hidden="true">→</span>
                </TransitionLink>
              </motion.div>
            </div>
          </div>

          {/* Right 7 cols: 5-tile 45-degree Diamond Collage */}
          <div className="lg:col-span-7">
            <motion.div
              style={shouldReduce ? undefined : { rotate: clusterRotate }}
              className="relative mx-auto h-[370px] sm:h-[480px] lg:h-[560px] w-full max-w-[680px]"
            >
              {COLLAGE_TILES.map((tile, idx) => (
                <ParallaxDiamondTile
                  key={tile.src}
                  tile={tile}
                  index={idx}
                  scrollYProgress={scrollYProgress}
                  reduced={shouldReduce}
                />
              ))}
            </motion.div>
          </div>
        </div>

        {/* Bottom mono ticker */}
        <div className="mt-10 sm:mt-14 pt-4 border-t border-[var(--q-line)] flex flex-wrap items-center justify-between gap-4 type-mono text-ink-muted">
          <span className="inline-flex items-center gap-2.5">
            <span className="h-2 w-2 rotate-45 bg-grain" aria-hidden="true" />
            <span>01 / 07 SERVICES — SCROLL</span>
          </span>
          <a
            href={BRAND.messengerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-ink transition-colors"
          >
            {BRAND.primaryCta} ↗
          </a>
        </div>
      </div>
    </section>
  );
}
