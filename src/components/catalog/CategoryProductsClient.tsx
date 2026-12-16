'use client';

import React, { useMemo, useState } from 'react';
import type { CategoryDefinition, Product } from '@/types/catalog';
import { MATERIALS } from '@/data/materials';
import { ProductCard } from '@/components/catalog/ProductCard';
import { DiamondPlaceholder } from '@/components/ui/Diamond';
import { TransitionLink } from '@/components/motion/TransitionLink';

interface CategoryProductsClientProps {
  category: CategoryDefinition;
  products: Product[];
}

export function CategoryProductsClient({
  category,
  products,
}: CategoryProductsClientProps) {
  const [material, setMaterial] = useState('all');
  const [sort, setSort] = useState<'default' | 'az'>('default');

  const availableMaterials = useMemo(() => {
    const slugs = new Set<string>();
    for (const p of products) {
      for (const m of p.materials) slugs.add(m);
    }
    return MATERIALS.filter((m) => slugs.has(m.slug));
  }, [products]);

  const visibleProducts = useMemo(() => {
    const filtered =
      material === 'all'
        ? products
        : products.filter((p) => p.materials.includes(material));

    if (sort === 'az') {
      return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
    }
    return filtered;
  }, [products, material, sort]);

  return (
    <div className="mx-auto max-w-[1560px] px-4 sm:px-8 lg:px-12 pt-24 sm:pt-32 pb-28 sm:pb-32">
      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="mb-6 sm:mb-8 type-mono text-ink-muted">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <TransitionLink href="/products" className="hover:text-ink">
              Furniture
            </TransitionLink>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-ink" aria-current="page">
            {category.name}
          </li>
        </ol>
      </nav>

      {/* Header */}
      <header className="max-w-3xl pb-10 border-b border-[var(--q-line)]">
        <p className="type-eyebrow text-grain mb-3">Made to Order</p>
        <h1 className="type-h2 text-ink mb-3">{category.name}</h1>
        <p className="type-body text-ink-muted">{category.shortNote}</p>
      </header>

      {/* Filter & Count Bar */}
      {products.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-b border-[var(--q-line)]">
          <span className="type-mono text-ink-muted">
            {visibleProducts.length} {visibleProducts.length === 1 ? 'design' : 'designs'}
          </span>

          <div className="flex flex-wrap items-center gap-3">
            {availableMaterials.length > 1 && (
              <label className="inline-flex items-center">
                <span className="sr-only">Filter by wood or material</span>
                <select
                  value={material}
                  onChange={(e) => setMaterial(e.target.value)}
                  className="min-h-[44px] border border-[var(--q-line)] bg-paper px-3 text-[13px] font-medium text-ink focus:border-grain focus:outline-none cursor-pointer"
                >
                  <option value="all">All Woods &amp; Materials</option>
                  {availableMaterials.map((m) => (
                    <option key={m.slug} value={m.slug}>
                      {m.name}
                    </option>
                  ))}
                </select>
              </label>
            )}

            {products.length > 1 && (
              <label className="inline-flex items-center">
                <span className="sr-only">Sort</span>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as 'default' | 'az')}
                  className="min-h-[44px] border border-[var(--q-line)] bg-paper px-3 text-[13px] font-medium text-ink focus:border-grain focus:outline-none cursor-pointer"
                >
                  <option value="default">Sort: Default</option>
                  <option value="az">Sort: A–Z</option>
                </select>
              </label>
            )}
          </div>
        </div>
      )}

      {/* Grid or Branded Coming-Soon Placeholder */}
      {visibleProducts.length === 0 ? (
        <div className="pt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 aspect-[4/3] w-full">
            <DiamondPlaceholder label={category.name} showCta />
          </div>
          <div className="lg:col-span-6 space-y-5">
            <p className="type-eyebrow text-grain">Custom Fabrication</p>
            <h2 className="type-h2 text-ink">Built to your measurements.</h2>
            <p className="type-body text-ink-muted">
              We fabricate {category.name.toLowerCase()} directly to your space and dimensions. Send
              your peg, floor plan, or rough measurement on Messenger and we&apos;ll share sample
              builds and a free quote.
            </p>
            <div className="pt-2">
              <TransitionLink
                href="/commission"
                className="btn-outline inline-flex min-h-[48px] items-center justify-center border border-black-q px-6 type-label text-ink"
              >
                Start a custom order brief →
              </TransitionLink>
            </div>
          </div>
        </div>
      ) : (
        <div className="pt-8 sm:pt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-12">
          {visibleProducts.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}

      <div className="mt-16 pt-8 border-t border-[var(--q-line)]">
        <TransitionLink
          href="/products"
          className="type-label inline-flex min-h-[44px] items-center gap-2 text-ink-muted hover:text-ink transition-colors"
        >
          <span aria-hidden="true">←</span>
          <span>Back to all furniture categories</span>
        </TransitionLink>
      </div>
    </div>
  );
}
