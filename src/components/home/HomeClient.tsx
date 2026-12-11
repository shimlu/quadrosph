'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { CATEGORIES } from '@/data/categories';
import { PRODUCTS as DEFAULT_PRODUCTS } from '@/data/products';
import { SHOWROOM } from '@/data/showroom';
import type { Product } from '@/types/catalog';
import { PreviewImage } from '@/components/ui/PreviewImage';
import { OpenFrameDatum } from '@/components/ui/OpenFrameDatum';
import { ParallaxImage } from '@/components/ui/ParallaxImage';
import { DragCarousel } from '@/components/ui/DragCarousel';
import { FocusProductSlider } from '@/components/home/FocusProductSlider';
import { ProductCard } from '@/components/catalog/ProductCard';
import {
  EASE_SETTLE,
  Reveal,
  TextReveal,
  StaggerGroup,
  StaggerItem,
} from '@/components/ui/MotionPrimitives';

const FEATURED_CATEGORY_SLUGS = [
  'dining-sets',
  'dining-tables',
  'bed-frames',
  'buffet-cabinets',
  'modular-cabinets',
  'bar-chairs',
  'hallway-console-tables',
  'center-tables',
];

export function HomeClient({ products = DEFAULT_PRODUCTS }: { products?: Product[] }) {
  const heroRef = useRef<HTMLElement>(null);
  const shouldReduce = useReducedMotion();
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImageY = useTransform(heroScroll, [0, 1], ['0%', '14%']);

  const featuredProducts = products.filter((p) => p.featured).slice(0, 3);
  const architecturalProducts = products.filter(
    (p) =>
      p.category === 'modular-cabinets' ||
      p.category === 'doors' ||
      p.category === 'buffet-cabinets' ||
      p.category === 'hallway-console-tables'
  );
  const carouselCategories = CATEGORIES.filter((c) =>
    FEATURED_CATEGORY_SLUGS.includes(c.slug)
  );

  return (
    <div>
      {/* 1. HERO (Full-bleed 100svh, Kiln Basalt) */}
      <section
        ref={heroRef}
        data-theme="dark"
        className="relative min-h-[100svh] bg-basalt text-chalk flex items-end pt-28 pb-24 sm:pb-20 overflow-hidden"
      >
        <motion.div
          initial={shouldReduce ? false : { scale: 1.07 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.4, ease: EASE_SETTLE }}
          style={shouldReduce ? undefined : { y: heroImageY }}
          className="absolute inset-0 will-change-transform"
        >
          <Image
            src="/images/hero/studio-hero.jpg"
            alt="Solid hardwood dining table with sculpted timber chairs"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </motion.div>
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-basalt/85 via-basalt/30 to-basalt/35"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1560px] px-4 sm:px-8 lg:px-12 flex items-end justify-between gap-8">
          <div className="max-w-xl space-y-5">
            <Reveal immediate delay={0.08} y={14}>
              <p className="type-mono text-chalk/80 uppercase">
                Meridian Woodworks · Architectural Joinery
              </p>
            </Reveal>
            <h1 className="type-hero text-chalk">
              <TextReveal immediate delay={0.18}>
                Solid hardwood, crafted to stay.
              </TextReveal>
            </h1>
            <Reveal immediate delay={0.32} y={16}>
              <p className="type-body text-chalk/85">
                Handcrafted solid timber furniture and custom architectural cabinetry.
              </p>
            </Reveal>
            <Reveal immediate delay={0.44} y={14} className="pt-2">
              <Link
                href="/products"
                className="link-editorial type-label inline-flex min-h-[44px] items-center gap-2 text-chalk pb-1 hover:text-narra-dark"
              >
                <span>View Products</span>
                <span className="link-arrow" aria-hidden="true">→</span>
              </Link>
            </Reveal>
          </div>

          <Reveal immediate delay={0.6} y={10} className="hidden sm:flex flex-col items-center gap-3 pb-2">
            <span className="type-mono text-[10px] tracking-[0.2em] uppercase text-chalk/60 [writing-mode:vertical-rl]">
              Scroll
            </span>
            <motion.span
              aria-hidden="true"
              animate={shouldReduce ? undefined : { scaleY: [0.4, 1, 0.4], opacity: [0.4, 0.9, 0.4] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="block h-10 w-px origin-top bg-chalk/60"
            />
          </Reveal>
        </div>
      </section>

      {/* 2. OUR PRODUCTS CAROUSEL */}
      <section className="bg-limestone text-timber py-20 sm:py-28 lg:py-32 border-b border-[var(--line-hairline)]">
        <div className="mx-auto max-w-[1560px] px-4 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10">
            <h2 className="type-h2 text-timber">
              <TextReveal>Our Products</TextReveal>
            </h2>
            <Reveal delay={0.1} y={12}>
              <Link
                href="/products"
                className="link-editorial type-label inline-flex min-h-[44px] items-center gap-2 text-timber hover:text-narra"
              >
                <span>View more products</span>
                <span className="link-arrow" aria-hidden="true">→</span>
              </Link>
            </Reveal>
          </div>

          <FocusProductSlider categories={carouselCategories} />
        </div>
      </section>

      {/* 3. FEATURED PIECES */}
      <section className="bg-limestone text-timber py-20 sm:py-28 lg:py-32">
        <div className="mx-auto max-w-[1560px] px-4 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div className="space-y-2">
              <Reveal y={12}>
                <p className="type-mono text-ash uppercase">Selected Works</p>
              </Reveal>
              <h2 className="type-h2 text-timber">
                <TextReveal delay={0.08}>Built from the slab up.</TextReveal>
              </h2>
            </div>
            <Reveal delay={0.14} y={12}>
              <Link
                href="/products"
                className="link-editorial type-label inline-flex min-h-[44px] items-center gap-2 text-timber hover:text-narra"
              >
                <span>View all products</span>
                <span className="link-arrow" aria-hidden="true">→</span>
              </Link>
            </Reveal>
          </div>

          <StaggerGroup className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {featuredProducts[0] && (
              <StaggerItem className="lg:col-span-7">
                <ProductCard
                  product={featuredProducts[0]}
                  sizes="(max-width: 1024px) 100vw, 58vw"
                />
              </StaggerItem>
            )}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-8 lg:gap-12">
              {featuredProducts.slice(1, 3).map((product) => (
                <StaggerItem key={product.slug}>
                  <ProductCard
                    product={product}
                    sizes="(max-width: 1024px) 50vw, 40vw"
                  />
                </StaggerItem>
              ))}
            </div>
          </StaggerGroup>
        </div>
      </section>

      {/* 4. MATERIAL PROVENANCE */}
      <section className="bg-limestone-soft text-timber py-20 sm:py-28 lg:py-32 border-y border-[var(--line-hairline)]">
        <div className="mx-auto max-w-[1560px] px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-6">
            <ParallaxImage className="aspect-[4/5] w-full bg-limestone">
              <PreviewImage
                src="/images/samples/dining-tables.jpg"
                alt="Hand-rubbed timber grain figure in satin oil finish"
                cropMode="clean"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </ParallaxImage>
          </div>

          <div className="lg:col-span-5 lg:col-start-8 space-y-6">
            <Reveal y={12}>
              <p className="type-mono text-ash uppercase">Material Soul</p>
            </Reveal>
            <h2 className="type-h2 text-timber">
              <TextReveal delay={0.08}>Wood that holds the light.</TextReveal>
            </h2>
            <Reveal delay={0.16} y={16}>
              <p className="type-body text-ash">
                Every board is selected for grain continuity, kiln-seasoned for humidity stability, and hand-rubbed in satin oil so its figure deepens over decades of daily use.
              </p>
            </Reveal>
            <Reveal delay={0.24} y={12} className="pt-2">
              <Link
                href="/materials"
                className="link-editorial type-label inline-flex min-h-[44px] items-center gap-2 text-timber pb-1 hover:text-narra"
              >
                <span>Material library</span>
                <span className="link-arrow" aria-hidden="true">→</span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. BESPOKE & MODULAR ARCHITECTURE */}
      <section className="bg-limestone text-timber py-20 sm:py-28 lg:py-32">
        <div className="mx-auto max-w-[1560px] px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12 items-end">
            <div className="lg:col-span-6 space-y-2">
              <Reveal y={12}>
                <p className="type-mono text-ash uppercase">Custom Work</p>
              </Reveal>
              <h2 className="type-h2 text-timber">
                <TextReveal delay={0.08}>Cut to your architecture.</TextReveal>
              </h2>
            </div>
            <Reveal delay={0.14} y={16} className="lg:col-span-5 lg:col-start-8 space-y-4">
              <p className="type-body text-ash">
                Standard pieces are starting points. Our workshop builds custom lengths, full-wall modular cabinets, and solid doors to your floor plan—working directly with homeowners, architects, and interior designers.
              </p>
              <Link
                href="/commission"
                className="link-editorial type-label inline-flex min-h-[44px] items-center gap-2 text-timber hover:text-narra"
              >
                <span>Commission a piece</span>
                <span className="link-arrow" aria-hidden="true">→</span>
              </Link>
            </Reveal>
          </div>

          <DragCarousel ariaLabel="Architectural millwork and casework">
            {architecturalProducts.map((product) => (
              <div key={product.slug} className="w-[78vw] sm:w-[44vw] lg:w-[30vw] shrink-0 snap-start">
                <ProductCard product={product} sizes="(max-width: 768px) 78vw, 30vw" />
              </div>
            ))}
          </DragCarousel>
        </div>
      </section>

      {/* 6. SHOWROOM */}
      <section
        data-theme="dark"
        className="bg-basalt text-chalk py-20 sm:py-28 lg:py-32 border-t border-[var(--line-hairline-dark)]"
      >
        <div className="mx-auto max-w-[1560px] px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-5 space-y-6">
            <Reveal y={12}>
              <p className="type-mono text-chalk-muted uppercase">Showroom &amp; Studio</p>
            </Reveal>
            <h2 className="type-h2 text-chalk">
              <TextReveal delay={0.08}>Visit the showroom.</TextReveal>
            </h2>
            <Reveal delay={0.16} y={16}>
              <p className="type-body text-chalk-muted">
                Walk the studio, inspect joinery joints in person, and compare oiled hardwood finishes in natural daylight. Private consultations available by appointment.
              </p>
            </Reveal>
            <Reveal delay={0.22} y={12} className="space-y-1 type-mono text-chalk-muted pt-1">
              <p>{SHOWROOM.city}</p>
              <p>{SHOWROOM.phones.join(' · ')}</p>
            </Reveal>
            <Reveal delay={0.28} y={12} className="pt-2">
              <Link
                href="/showroom"
                className="link-editorial type-label inline-flex min-h-[44px] items-center gap-2 text-chalk pb-1 hover:text-narra-dark"
              >
                <span>Book a showroom visit</span>
                <span className="link-arrow" aria-hidden="true">→</span>
              </Link>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <OpenFrameDatum theme="dark" dimensionsLabel="STUDIO" finishLabel="SHOWROOM GALLERY">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <PreviewImage
                  src="/images/hero/studio-hero.jpg"
                  alt="Meridian Woodworks showroom gallery"
                  cropMode="clean"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                />
              </div>
            </OpenFrameDatum>
          </div>
        </div>
      </section>
    </div>
  );
}
