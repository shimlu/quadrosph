'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { CATEGORIES } from '@/data/categories';
import { PRODUCTS } from '@/data/products';
import { SHOWROOM } from '@/data/showroom';
import { PreviewImage } from '@/components/ui/PreviewImage';
import { OpenFrameDatum } from '@/components/ui/OpenFrameDatum';
import { ParallaxImage } from '@/components/ui/ParallaxImage';
import { DragCarousel } from '@/components/ui/DragCarousel';
import { FocusProductSlider } from '@/components/home/FocusProductSlider';
import { ProductCard } from '@/components/catalog/ProductCard';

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

export function HomeClient() {
  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 3);
  const architecturalProducts = PRODUCTS.filter(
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
        data-theme="dark"
        className="relative min-h-[100svh] bg-basalt text-chalk flex items-end pt-28 pb-24 sm:pb-20 overflow-hidden"
      >
        <Image
          src="/images/hero/studio-hero.jpg"
          alt="Solid hardwood dining table with sculpted timber chairs"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-basalt/85 via-basalt/30 to-basalt/35"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1560px] px-4 sm:px-8 lg:px-12">
          <div className="max-w-xl space-y-5">
            <p className="type-mono text-chalk/80 uppercase">
              Meridian Woodworks · Architectural Joinery
            </p>
            <h1 className="type-hero text-chalk">
              Solid hardwood, crafted to stay.
            </h1>
            <p className="type-body text-chalk/85">
              Handcrafted solid timber furniture and custom architectural cabinetry.
            </p>
            <div className="pt-2">
              <Link
                href="/products"
                className="type-label inline-flex min-h-[44px] items-center gap-2 text-chalk border-b border-narra-dark pb-1 hover:text-narra-dark transition-colors"
              >
                <span>View Products</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. OUR PRODUCTS CAROUSEL */}
      <section className="bg-limestone text-timber py-20 sm:py-28 lg:py-32 border-b border-[var(--line-hairline)]">
        <div className="mx-auto max-w-[1560px] px-4 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10">
            <h2 className="type-h2 text-timber">Our Products</h2>
            <Link
              href="/products"
              className="type-label inline-flex min-h-[44px] items-center gap-2 text-timber hover:text-narra transition-colors"
            >
              <span>View more products</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <FocusProductSlider categories={carouselCategories} />
        </div>
      </section>

      {/* 3. FEATURED PIECES */}
      <section className="bg-limestone text-timber py-20 sm:py-28 lg:py-32">
        <div className="mx-auto max-w-[1560px] px-4 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div className="space-y-2">
              <p className="type-mono text-ash uppercase">Selected Works</p>
              <h2 className="type-h2 text-timber">Built from the slab up.</h2>
            </div>
            <Link
              href="/products"
              className="type-label inline-flex min-h-[44px] items-center gap-2 text-timber hover:text-narra transition-colors"
            >
              <span>View all products</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {featuredProducts[0] && (
              <div className="lg:col-span-7">
                <ProductCard
                  product={featuredProducts[0]}
                  sizes="(max-width: 1024px) 100vw, 58vw"
                />
              </div>
            )}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-8 lg:gap-12">
              {featuredProducts.slice(1, 3).map((product) => (
                <ProductCard
                  key={product.slug}
                  product={product}
                  sizes="(max-width: 1024px) 50vw, 40vw"
                />
              ))}
            </div>
          </div>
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
            <p className="type-mono text-ash uppercase">Material Soul</p>
            <h2 className="type-h2 text-timber">Wood that holds the light.</h2>
            <p className="type-body text-ash">
              Every board is selected for grain continuity, kiln-seasoned for humidity stability, and hand-rubbed in satin oil so its figure deepens over decades of daily use.
            </p>
            <div className="pt-2">
              <Link
                href="/materials"
                className="type-label inline-flex min-h-[44px] items-center gap-2 text-timber border-b border-timber pb-1 hover:text-narra hover:border-narra transition-colors"
              >
                <span>Material library</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. BESPOKE & MODULAR ARCHITECTURE */}
      <section className="bg-limestone text-timber py-20 sm:py-28 lg:py-32">
        <div className="mx-auto max-w-[1560px] px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12 items-end">
            <div className="lg:col-span-6 space-y-2">
              <p className="type-mono text-ash uppercase">Custom Work</p>
              <h2 className="type-h2 text-timber">Cut to your architecture.</h2>
            </div>
            <div className="lg:col-span-5 lg:col-start-8 space-y-4">
              <p className="type-body text-ash">
                Standard pieces are starting points. Our workshop builds custom lengths, full-wall modular cabinets, and solid doors to your floor plan—working directly with homeowners, architects, and interior designers.
              </p>
              <Link
                href="/commission"
                className="type-label inline-flex min-h-[44px] items-center gap-2 text-timber hover:text-narra transition-colors"
              >
                <span>Commission a piece</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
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
            <p className="type-mono text-chalk-muted uppercase">Showroom &amp; Studio</p>
            <h2 className="type-h2 text-chalk">Visit the showroom.</h2>
            <p className="type-body text-chalk-muted">
              Walk the studio, inspect joinery joints in person, and compare oiled hardwood finishes in natural daylight. Private consultations available by appointment.
            </p>
            <div className="space-y-1 type-mono text-chalk-muted pt-1">
              <p>{SHOWROOM.city}</p>
              <p>{SHOWROOM.phones.join(' · ')}</p>
            </div>
            <div className="pt-2">
              <Link
                href="/showroom"
                className="type-label inline-flex min-h-[44px] items-center gap-2 text-chalk border-b border-narra-dark pb-1 hover:text-narra-dark transition-colors"
              >
                <span>Book a showroom visit</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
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
