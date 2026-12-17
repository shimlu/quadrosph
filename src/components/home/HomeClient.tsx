'use client';

import React from 'react';
import { CATEGORIES } from '@/data/categories';
import type { Product } from '@/types/catalog';
import { IntroLoader } from '@/components/home/IntroLoader';
import { HeroDiamondCollage } from '@/components/home/HeroDiamondCollage';
import { ServicesMarquee } from '@/components/home/ServicesMarquee';
import { FeaturedPiecesSection } from '@/components/home/FeaturedPiecesSection';
import { ServicesIndex } from '@/components/home/ServicesIndex';
import { FocusProductSlider } from '@/components/home/FocusProductSlider';
import { LiveEdgeSpotlight } from '@/components/home/LiveEdgeSpotlight';
import { ProcessTrack } from '@/components/home/ProcessTrack';
import { RecentBuildsGallery } from '@/components/home/RecentBuildsGallery';
import { CraftValuesBand } from '@/components/home/CraftValuesBand';
import { FinalCtaBand } from '@/components/home/FinalCtaBand';
import { Reveal } from '@/components/ui/MotionPrimitives';

interface HomeClientProps {
  products: Product[];
}

export function HomeClient({ products }: HomeClientProps) {
  const mediaCategories = CATEGORIES.filter((c) => c.hasMedia);

  return (
    <div data-pieces-count={products.length}>
      {/* 5.0 First-visit intro loader */}
      <IntroLoader />

      {/* 5.1 Hero: Diamond Collage */}
      <HeroDiamondCollage />

      {/* 5.2 Velocity-aware 7-Services Marquee Strip */}
      <ServicesMarquee />

      {/* 5.25 Featured Pieces Showcase (Admin-driven) */}
      <FeaturedPiecesSection products={products} />

      {/* 5.3 "What we build": Interactive Services Index */}
      <ServicesIndex />

      {/* 5.4 Featured Category Carousel (media-ready categories only) */}
      <section className="bg-paper text-ink py-20 sm:py-28">
        <div className="mx-auto max-w-[1560px] px-4 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 mb-8 border-b border-[var(--q-line)]">
            <div className="space-y-2.5">
              <Reveal y={10}>
                <p className="type-eyebrow text-ink-muted">Built in Our Shop</p>
              </Reveal>
              <h2 className="type-h2 text-ink">Featured collections.</h2>
            </div>
            <p className="type-mono text-ink-muted">
              DRAG, SWIPE, OR USE ARROWS
            </p>
          </div>

          <FocusProductSlider categories={mediaCategories} />
        </div>
      </section>

      {/* 5.5 Live Edge Spotlight: Pinned 250vh Scroll Story */}
      <LiveEdgeSpotlight />

      {/* 5.6 Process: Horizontal Scroll-Jacked "From DM to delivery" */}
      <ProcessTrack />

      {/* 5.7 Projects / Work Gallery: "Recent builds" */}
      <RecentBuildsGallery />

      {/* 5.8 Craft Values Band (Dark) */}
      <CraftValuesBand />

      {/* 5.9 Final CTA: "Let's build yours." */}
      <FinalCtaBand />
    </div>
  );
}
