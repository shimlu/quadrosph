'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { BRAND } from '@/data/brand';
import { SplitText } from '@/components/motion/SplitText';
import { TransitionLink } from '@/components/motion/TransitionLink';
import { Diamond } from '@/components/ui/Diamond';
import { EASE_SETTLE } from '@/components/ui/MotionPrimitives';
import { useQuote } from '@/components/providers/QuoteProvider';

interface CollageTile {
  src: string;
  alt: string;
  label: string;
  category: string;
  href: string;
  objectPosition?: string;
  positionClass: string;
  sizeClass: string;
  speed: number;
  offsetFrom: { x: number; y: number };
  priority?: boolean;
  featuredShadow?: boolean;
}

const COLLAGE_TILES: CollageTile[] = [
  {
    src: '/images/quadros/dining-sets/live-edge-dining-set-curved-armchairs.jpg',
    alt: 'Live-edge solid wood dining table with curved armchairs and cushioned seats',
    label: 'Live-Edge Slab Dining Set',
    category: 'Dining Sets',
    href: '/products/category/dining-sets',
    positionClass: 'top-[4%] left-[20%] sm:left-[22%] z-20',
    sizeClass:
      'h-[225px] w-[225px] sm:h-[295px] sm:w-[295px] lg:h-[345px] lg:w-[345px] xl:h-[375px] xl:w-[375px]',
    speed: -24,
    offsetFrom: { x: -30, y: -26 },
    priority: true,
    featuredShadow: true,
  },
  {
    src: '/images/quadros/panel-doors/pivot-panel-door-storefront.jpg',
    alt: 'Horizontal-grooved solid wood pivot door set in a black steel storefront frame',
    label: 'Storefront Wood Pivot Door',
    category: 'Doors & Jambs',
    href: '/products/category/doors-and-jambs',
    objectPosition: '58% 42%',
    positionClass: 'top-[2%] right-[1%] sm:right-[2%] z-10',
    sizeClass:
      'h-[165px] w-[165px] sm:h-[215px] sm:w-[215px] lg:h-[250px] lg:w-[250px] xl:h-[270px] xl:w-[270px]',
    speed: 32,
    offsetFrom: { x: 34, y: -24 },
  },
  {
    src: '/images/quadros/upholstery/curved-velvet-lounge-sofa.jpg',
    alt: 'Custom serpentine three-tier blush velvet lounge sofa in a commercial interior',
    label: 'Serpentine Velvet Lounge Sofa',
    category: 'Upholstery',
    href: '/products/category/upholstery',
    positionClass: 'top-[35%] left-[0%] sm:left-[1%] z-10',
    sizeClass:
      'h-[170px] w-[170px] sm:h-[220px] sm:w-[220px] lg:h-[255px] lg:w-[255px] xl:h-[275px] xl:w-[275px]',
    speed: 26,
    offsetFrom: { x: -36, y: 20 },
  },
  {
    src: '/images/quadros/bed-frames/solid-wood-bunk-bed-golden-hour.jpg',
    alt: 'Solid wood double-deck bunk bed frame built with guardrails and integrated ladder',
    label: 'Solid Wood Bunk Bed Frame',
    category: 'Bed Frames',
    href: '/products/category/bed-frames',
    positionClass: 'bottom-[5%] left-[24%] sm:left-[26%] z-20',
    sizeClass:
      'h-[180px] w-[180px] sm:h-[235px] sm:w-[235px] lg:h-[270px] lg:w-[270px] xl:h-[290px] xl:w-[290px]',
    speed: -18,
    offsetFrom: { x: 18, y: 36 },
  },
  {
    src: '/images/quadros/dining-sets/fluted-pedestal-dining-set-terracotta.jpg',
    alt: 'Fluted cylindrical pedestal dining table paired with terracotta upholstered chairs',
    label: 'Fluted Pedestal Dining Set',
    category: 'Dining Sets',
    href: '/products/category/dining-sets',
    positionClass: 'bottom-[9%] right-[2%] sm:right-[3%] z-10',
    sizeClass:
      'h-[165px] w-[165px] sm:h-[215px] sm:w-[215px] lg:h-[245px] lg:w-[245px] xl:h-[265px] xl:w-[265px]',
    speed: 38,
    offsetFrom: { x: 36, y: 30 },
  },
];

function ParallaxDiamondTile({
  tile,
  index,
  isActive,
  onActivate,
  scrollYProgress,
  reduced,
}: {
  tile: CollageTile;
  index: number;
  isActive: boolean;
  onActivate: () => void;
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
      whileHover={reduced ? undefined : { y: -8, scale: 1.04 }}
      className={`absolute ${tile.positionClass} ${tile.sizeClass} hover:z-30 focus-within:z-30 group transition-shadow ${
        tile.featuredShadow ? 'drop-shadow-[0_24px_38px_rgba(13,13,13,0.18)]' : ''
      }`}
    >
      <TransitionLink
        href={tile.href}
        onMouseEnter={onActivate}
        onFocus={onActivate}
        aria-label={`${tile.label} — ${tile.category}`}
        className="relative block h-full w-full focus:outline-none"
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
              sizes="(max-width: 640px) 230px, (max-width: 1024px) 300px, 385px"
              style={tile.objectPosition ? { objectPosition: tile.objectPosition } : undefined}
              className="object-cover q-photo-grade transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 q-grain-overlay" />
            {/* Subtle sheen & warm grain highlight on hover/active */}
            <div
              className={`pointer-events-none absolute inset-0 bg-gradient-to-tr from-black-q/35 via-transparent to-grain/20 transition-opacity duration-300 ${
                isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
              }`}
              aria-hidden="true"
            />
          </div>
        </Diamond>

        {/* Warm grain corner indicator */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute top-[6%] left-1/2 -translate-x-1/2 h-2.5 w-2.5 rotate-45 border border-black-q transition-all duration-300 ${
            isActive
              ? 'bg-grain scale-110 opacity-100'
              : 'bg-paper/80 scale-75 opacity-0 group-hover:opacity-100 group-hover:scale-100'
          }`}
        />
      </TransitionLink>
    </motion.div>
  );
}

export function HeroDiamondCollage() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduce = Boolean(useReducedMotion());
  const { openDrawer } = useQuote();
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const clusterRotate = useTransform(scrollYProgress, [0, 1], [0, 2]);
  const activeTile = COLLAGE_TILES[activeIndex] ?? COLLAGE_TILES[0];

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
              className="relative mx-auto h-[430px] sm:h-[560px] lg:h-[650px] xl:h-[700px] w-full max-w-[820px] lg:-mr-6 xl:-mr-10"
            >
              {/* Architectural hairline diamond halo & diagonal drafting lines */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
              >
                <div className="h-[290px] w-[290px] sm:h-[390px] sm:w-[390px] lg:h-[460px] lg:w-[460px] rotate-45 border border-black-q/15" />
                <div className="absolute h-px w-[85%] rotate-45 bg-black-q/10" />
                <div className="absolute h-px w-[85%] -rotate-45 bg-black-q/10" />
              </div>

              {/* Matte charcoal bevelled accent diamond (top-left vertex) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-[12%] left-[8%] sm:left-[10%] z-10 h-9 w-9 sm:h-11 sm:w-11"
              >
                <Diamond bevel className="h-full w-full" innerClassName="bg-charcoal" />
              </div>

              {/* Crisp outline accent diamond with warm grain dot (bottom-left vertex) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-[12%] left-[12%] sm:left-[14%] z-10 h-7 w-7 sm:h-9 sm:w-9 rotate-45 border-2 border-black-q flex items-center justify-center bg-mist/80"
              >
                <span className="h-2 w-2 bg-grain" />
              </div>

              {COLLAGE_TILES.map((tile, idx) => (
                <ParallaxDiamondTile
                  key={tile.src}
                  tile={tile}
                  index={idx}
                  isActive={activeIndex === idx}
                  onActivate={() => setActiveIndex(idx)}
                  scrollYProgress={scrollYProgress}
                  reduced={shouldReduce}
                />
              ))}
            </motion.div>

            {/* Sleek architectural readout bar for hovered/focused tile */}
            <div className="mt-3 mx-auto max-w-[820px] lg:-mr-6 xl:-mr-10">
              <TransitionLink
                href={activeTile.href}
                className="group flex items-center justify-between gap-4 border-2 border-black-q bg-paper/90 px-4 py-3 hover:bg-black-q hover:text-paper transition-colors duration-200"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="type-mono text-xs text-grain group-hover:text-grain-light shrink-0">
                    0{activeIndex + 1} / 0{COLLAGE_TILES.length}
                  </span>
                  <span className="h-3.5 w-px bg-black-q/20 group-hover:bg-paper/20 shrink-0" aria-hidden="true" />
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={activeTile.src}
                      initial={shouldReduce ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={shouldReduce ? undefined : { opacity: 0, y: -6 }}
                      transition={{ duration: 0.2, ease: EASE_SETTLE }}
                      className="flex flex-wrap items-baseline gap-x-2.5 min-w-0"
                    >
                      <span className="type-eyebrow text-[9px] tracking-[0.2em] text-ink-muted group-hover:text-ash-q">
                        {activeTile.category}
                      </span>
                      <span className="text-sm font-medium truncate">{activeTile.label}</span>
                    </motion.div>
                  </AnimatePresence>
                </div>
                <span className="type-mono text-xs shrink-0 transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </TransitionLink>
            </div>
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
