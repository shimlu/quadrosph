'use client';

import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import type { CategoryDefinition, CategorySlug, Product } from '@/types/catalog';
import { MATERIALS } from '@/data/materials';
import { ProductCard } from '@/components/catalog/ProductCard';
import { PreviewImage } from '@/components/ui/PreviewImage';
import { DiamondPlaceholder } from '@/components/ui/Diamond';
import { TransitionLink } from '@/components/motion/TransitionLink';
import { BevelHover } from '@/components/motion/BevelHover';
import { EASE_SETTLE, Reveal } from '@/components/ui/MotionPrimitives';

interface CatalogExplorerClientProps {
  categories: CategoryDefinition[];
  products: Product[];
}

export function CatalogExplorerClient({
  categories,
  products,
}: CatalogExplorerClientProps) {
  const searchParams = useSearchParams();
  const shouldReduce = useReducedMotion();
  const materialParam = searchParams.get('material') || 'all';
  const [selectedCategory, setSelectedCategory] = useState<'all' | CategorySlug>('all');
  const [materialFilter, setMaterialFilter] = useState<string>(materialParam);

  const visibleProducts = useMemo(() => {
    return products.filter((p) => {
      if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
      if (materialFilter !== 'all' && !p.materials.includes(materialFilter)) return false;
      return true;
    });
  }, [products, selectedCategory, materialFilter]);

  const activeCategoryDef =
    selectedCategory === 'all'
      ? null
      : categories.find((c) => c.slug === selectedCategory) ?? null;

  return (
    <div className="bg-mist text-ink">
      {/* Dark Diamond-Pattern Catalog Hero */}
      <section
        data-theme="dark"
        className="relative overflow-hidden bg-black-q text-paper pt-28 sm:pt-36 pb-16 sm:pb-20 q-section-cut-bottom"
      >
        <div
          className="pointer-events-none absolute inset-0 q-diamond-pattern opacity-45"
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-[1560px] px-4 sm:px-8 lg:px-12 space-y-6">
          <Reveal immediate y={12}>
            <p className="type-eyebrow text-grain-light">Furniture &amp; Millwork</p>
          </Reveal>
          <Reveal immediate delay={0.08} y={14}>
            <h1 className="type-hero text-paper max-w-4xl">
              Custom pieces built for your space.
            </h1>
          </Reveal>
          <Reveal immediate delay={0.14} y={12}>
            <p className="type-body text-ash-q">
              Browse dining sets, live-edge slabs, bed frames, upholstery, and solid doors—all made
              to order. No catalog lock-in: every piece adjusts to your measurements.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Filter Chips + Active Catalog Grid */}
      <section className="mx-auto max-w-[1560px] px-4 sm:px-8 lg:px-12 pt-10 pb-20">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[var(--q-line)]">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter by furniture category">
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`relative min-h-[44px] px-4 type-label border transition-colors cursor-pointer ${
                selectedCategory === 'all'
                  ? 'text-paper border-black-q'
                  : 'border-[var(--q-line)] bg-paper text-ink-muted hover:text-ink hover:border-black-q'
              }`}
            >
              {selectedCategory === 'all' && (
                <motion.span
                  layoutId="catalog-category-pill"
                  transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                  className="absolute inset-0 bg-black-q"
                />
              )}
              <span className="relative z-10">All Pieces ({products.length})</span>
            </button>

            {categories.map((cat) => {
              const active = selectedCategory === cat.slug;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`relative min-h-[44px] px-4 type-label border transition-colors cursor-pointer ${
                    active
                      ? 'text-paper border-black-q'
                      : 'border-[var(--q-line)] bg-paper text-ink-muted hover:text-ink hover:border-black-q'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="catalog-category-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 bg-black-q"
                    />
                  )}
                  <span className="relative z-10">{cat.name}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <label className="inline-flex items-center">
              <span className="sr-only">Filter by material</span>
              <select
                value={materialFilter}
                onChange={(e) => setMaterialFilter(e.target.value)}
                className="min-h-[44px] border border-[var(--q-line)] bg-paper px-3 text-sm text-ink focus:border-grain focus:outline-none cursor-pointer"
              >
                <option value="all">All Woods &amp; Materials</option>
                {MATERIALS.map((m) => (
                  <option key={m.slug} value={m.slug}>
                    {m.name}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {/* Empty / Coming-Soon Category State vs Filtered Grid */}
        {visibleProducts.length === 0 ? (
          <div className="pt-12 max-w-2xl mx-auto">
            <div className="aspect-[16/10] w-full">
              <DiamondPlaceholder
                label={activeCategoryDef?.name ?? 'Custom Piece'}
                showCta
              />
            </div>
            {materialFilter !== 'all' && (
              <div className="mt-4 text-center">
                <button
                  type="button"
                  onClick={() => setMaterialFilter('all')}
                  className="link-editorial type-mono text-grain cursor-pointer"
                >
                  Reset wood &amp; material filter →
                </button>
              </div>
            )}
          </div>
        ) : (
          <motion.div
            layout
            className="pt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12"
          >
            <AnimatePresence mode="popLayout">
              {visibleProducts.map((product) => (
                <motion.div
                  key={product.slug}
                  layout
                  initial={shouldReduce ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3, ease: EASE_SETTLE }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Complete 8-Category Directory */}
        <div className="mt-24 pt-14 border-t border-[var(--q-line)] space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="type-eyebrow text-ink-muted">Directory</p>
              <h2 className="type-h2 text-ink">Browse by category</h2>
            </div>
            <TransitionLink
              href="/commission"
              className="link-editorial type-label text-grain"
            >
              Need something fully custom? Start a brief →
            </TransitionLink>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-5 gap-y-10">
            {categories.map((cat) => {
              const count = products.filter((p) => p.category === cat.slug).length;
              return (
                <TransitionLink
                  key={cat.slug}
                  href={`/products/category/${cat.slug}`}
                  className="group block"
                >
                  <BevelHover>
                    <div className="relative aspect-[4/5] w-full overflow-hidden bg-charcoal">
                      {cat.hasMedia && cat.previewImage ? (
                        <div className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]">
                          <PreviewImage
                            src={cat.previewImage}
                            alt={cat.name}
                            cropMode={cat.cropMode}
                            objectPosition={cat.imagePosition}
                            sizes="(max-width: 768px) 50vw, 25vw"
                          />
                        </div>
                      ) : (
                        <DiamondPlaceholder label={cat.name} />
                      )}
                    </div>
                  </BevelHover>
                  <div className="pt-3 flex items-baseline justify-between gap-2">
                    <h3 className="type-card text-base sm:text-lg text-ink group-hover:text-grain transition-colors">
                      {cat.name}
                    </h3>
                    <span className="link-arrow type-mono text-ink-muted group-hover:text-grain">
                      →
                    </span>
                  </div>
                  <p className="mt-0.5 type-mono text-ink-muted text-xs">
                    {cat.hasMedia
                      ? `${count} ${count === 1 ? 'design' : 'designs'}`
                      : 'Made to order · Ask for samples'}
                  </p>
                </TransitionLink>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
