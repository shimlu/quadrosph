'use client';

import React, { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Product } from '@/types/catalog';
import { PreviewImage } from '@/components/ui/PreviewImage';
import { TransitionLink } from '@/components/motion/TransitionLink';
import { useQuote } from '@/components/providers/QuoteProvider';
import { formatPrice } from '@/lib/format';
import {
  EASE_SETTLE,
  Reveal,
  StaggerGroup,
  StaggerItem,
  TextReveal,
} from '@/components/ui/MotionPrimitives';

interface FeaturedPiecesSectionProps {
  products: Product[];
}

export function FeaturedPiecesSection({ products }: FeaturedPiecesSectionProps) {
  const shouldReduce = Boolean(useReducedMotion());
  const stageRef = useRef<HTMLDivElement>(null);
  const { addItem, hasItem, openDrawer } = useQuote();

  const featured = products.filter((p) => p.featured);
  const featuredList = featured.length > 0 ? featured : products.slice(0, 4);

  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start end', 'end start'],
  });
  const stageParallaxY = useTransform(scrollYProgress, [0, 1], [14, -14]);

  if (products.length === 0 || featuredList.length === 0) {
    return null;
  }

  const safeIndex = Math.min(activeIndex, featuredList.length - 1);
  const active = featuredList[safeIndex];
  const primaryFinish = active.finishes[0];
  const primaryImage = primaryFinish?.productImages[0];

  const step = (delta: number) => {
    setActiveIndex((prev) => {
      const clamped = Math.min(prev, featuredList.length - 1);
      return (clamped + delta + featuredList.length) % featuredList.length;
    });
  };

  const alreadyInQuote = primaryFinish
    ? hasItem(active.slug, primaryFinish.id)
    : false;

  const handleQuoteAction = () => {
    if (!primaryFinish || !primaryImage) {
      openDrawer();
      return;
    }
    if (alreadyInQuote) {
      openDrawer();
      return;
    }
    addItem({
      slug: active.slug,
      sku: active.sku,
      name: active.name,
      finishId: primaryFinish.id,
      finishName: primaryFinish.name,
      imageSrc: primaryImage.src,
      cropMode: primaryImage.cropMode,
      dimensionsLabel: active.dimensions.note ?? 'Made to your measurements',
    });
    openDrawer();
  };

  return (
    <section className="relative bg-paper text-ink py-20 sm:py-28 border-b border-[var(--q-line)] overflow-hidden">
      {/* Subtle 45-degree drafting backdrop */}
      <div
        className="pointer-events-none absolute inset-0 q-diamond-pattern-light opacity-45"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1560px] px-4 sm:px-8 lg:px-12">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 mb-10 border-b border-[var(--q-line)]">
          <div className="space-y-2.5">
            <Reveal y={10}>
              <p className="type-eyebrow text-ink-muted">Featured Builds</p>
            </Reveal>
            <h2 className="type-h2 text-ink">
              <TextReveal>Signature pieces from the workshop.</TextReveal>
            </h2>
          </div>

          <div className="flex items-center gap-4 self-start sm:self-end">
            <span className="type-mono text-ink-muted">
              {String(safeIndex + 1).padStart(2, '0')} /{' '}
              {String(featuredList.length).padStart(2, '0')}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous featured piece"
                className="btn-icon inline-flex h-11 w-11 items-center justify-center border border-black-q bg-mist text-ink cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next featured piece"
                className="btn-icon inline-flex h-11 w-11 items-center justify-center border border-black-q bg-mist text-ink cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* 12-Col Architectural Split Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left 7 cols: Master Stage */}
          <div ref={stageRef} className="lg:col-span-7">
            <motion.div
              style={shouldReduce ? undefined : { y: stageParallaxY }}
              className="relative"
            >
              {/* Isometric grey bevel accents */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-2 -right-2.5 bottom-2.5 w-2.5 bg-ash-q hidden sm:block"
                style={{
                  clipPath: 'polygon(0 0, 100% 10px, 100% 100%, 0 calc(100% - 10px))',
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-2 right-0 -bottom-2.5 h-2.5 bg-steel hidden sm:block"
                style={{
                  clipPath: 'polygon(0 0, 100% 0, calc(100% + 10px) 100%, 10px 100%)',
                }}
              />

              <div className="relative border-[3px] border-black-q bg-charcoal">
                {/* Visual Stage */}
                <div className="relative aspect-[4/3] sm:aspect-[16/11] w-full overflow-hidden bg-charcoal">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={active.slug}
                      initial={
                        shouldReduce
                          ? { opacity: 0 }
                          : {
                              clipPath: 'polygon(0% 100%, 0% 100%, 0% 100%, 0% 100%)',
                              scale: 1.06,
                              opacity: 0.9,
                            }
                      }
                      animate={
                        shouldReduce
                          ? { opacity: 1 }
                          : {
                              clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
                              scale: 1,
                              opacity: 1,
                            }
                      }
                      exit={shouldReduce ? { opacity: 0 } : { opacity: 0 }}
                      transition={{ duration: shouldReduce ? 0.2 : 0.65, ease: EASE_SETTLE }}
                      className="absolute inset-0"
                    >
                      <PreviewImage
                        src={primaryImage?.src}
                        alt={primaryImage?.alt ?? active.name}
                        cropMode={primaryImage?.cropMode ?? 'clean'}
                        objectPosition={primaryImage?.objectPosition}
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        priority
                      />
                    </motion.div>
                  </AnimatePresence>

                  {/* Top-left floating dark badge */}
                  <div className="pointer-events-none absolute top-4 left-4 z-10 inline-flex items-center gap-2.5 bg-black-q/90 text-paper px-3 py-1.5 border border-paper/15">
                    <span
                      className="h-2 w-2 rotate-45 bg-grain-light shrink-0"
                      aria-hidden="true"
                    />
                    <span className="type-eyebrow text-[9px] tracking-[0.2em]">
                      FEATURED · {active.sku}
                    </span>
                  </div>
                </div>

                {/* Architectural Caption Plate */}
                <div className="bg-mist border-t-[3px] border-black-q p-5 sm:p-6 space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <p className="type-mono text-ink-muted">
                        {active.collection}
                        {active.dimensions.customizable
                          ? ' · Made to your measurements'
                          : ''}
                      </p>
                      <h3 className="type-h2 text-2xl sm:text-3xl text-ink">
                        {active.name}
                      </h3>
                    </div>

                    {active.finishes.length > 0 && (
                      <div
                        className="flex items-center gap-2 shrink-0 pt-1"
                        aria-label="Available finishes"
                      >
                        {active.finishes.map((finish) => (
                          <span
                            key={finish.id}
                            title={finish.name}
                            className="h-4 w-4 rotate-45 border border-black-q/60"
                            style={{ backgroundColor: finish.swatchHex }}
                          />
                        ))}
                      </div>
                    )}
                  </div>

                  <p className="type-body text-ink-muted">{active.story}</p>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-[var(--q-line)]">
                    <p className="type-mono text-ink">
                      {formatPrice(active.price, active.priceCurrency, active.priceNote)}
                    </p>

                    <div className="flex flex-wrap items-center gap-3">
                      <TransitionLink
                        href={`/products/${active.slug}`}
                        className="btn-primary inline-flex min-h-[46px] items-center justify-center gap-2 px-5 type-label"
                      >
                        <span>Inspect piece</span>
                        <span aria-hidden="true">→</span>
                      </TransitionLink>

                      <button
                        type="button"
                        onClick={handleQuoteAction}
                        className="btn-outline inline-flex min-h-[46px] items-center justify-center px-5 border border-black-q type-label text-ink cursor-pointer"
                      >
                        {alreadyInQuote ? 'In quote list · View' : 'Add to quote'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right 5 cols: Interactive Featured Index Rail */}
          <div className="lg:col-span-5">
            <StaggerGroup className="border-t border-[var(--q-line)]">
              {featuredList.map((item, idx) => {
                const isActive = idx === safeIndex;
                const thumb = item.finishes[0]?.productImages[0];
                return (
                  <StaggerItem key={item.slug}>
                    <button
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-current={isActive ? 'true' : undefined}
                      className={`group relative w-full text-left flex items-center gap-4 p-4 border-b border-[var(--q-line)] transition-colors cursor-pointer ${
                        isActive ? 'bg-mist' : 'hover:bg-mist/60'
                      }`}
                    >
                      {/* Active sliding left accent bar */}
                      {isActive && (
                        <motion.span
                          layoutId="featured-piece-indicator"
                          transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                          className="absolute left-0 top-0 bottom-0 w-1 bg-grain"
                          aria-hidden="true"
                        />
                      )}

                      {/* Rotated diamond index badge */}
                      <span
                        className={`relative flex h-7 w-7 shrink-0 items-center justify-center border transition-colors ${
                          isActive
                            ? 'border-black-q bg-black-q text-paper'
                            : 'border-[var(--q-line)] bg-paper text-ink-muted group-hover:border-black-q group-hover:text-ink'
                        }`}
                      >
                        <span className="type-mono text-[10px]">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </span>

                      {/* Thumbnail */}
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden border border-black-q/20 bg-charcoal">
                        <PreviewImage
                          src={thumb?.src}
                          alt={thumb?.alt ?? item.name}
                          cropMode={thumb?.cropMode ?? 'clean'}
                          objectPosition={thumb?.objectPosition}
                          sizes="64px"
                        />
                      </div>

                      {/* Details */}
                      <div className="min-w-0 flex-1 space-y-1">
                        <p className="type-eyebrow text-[9px] text-ink-muted">
                          {item.collection}
                        </p>
                        <p
                          className={`text-sm font-medium truncate transition-colors ${
                            isActive
                              ? 'text-ink'
                              : 'text-ink group-hover:text-grain'
                          }`}
                        >
                          {item.name}
                        </p>
                        <p className="type-mono text-[11px] text-ink-muted truncate">
                          {formatPrice(item.price, item.priceCurrency, item.priceNote)}
                        </p>
                      </div>
                    </button>
                  </StaggerItem>
                );
              })}
            </StaggerGroup>

            <div className="pt-6 flex items-center justify-between">
              <TransitionLink
                href="/products"
                className="link-editorial inline-flex min-h-[44px] items-center gap-2 type-label text-ink hover:text-grain"
              >
                <span>View all {products.length} pieces</span>
                <span className="link-arrow" aria-hidden="true">
                  →
                </span>
              </TransitionLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

