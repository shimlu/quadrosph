'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import type { CategoryDefinition, Product } from '@/types/catalog';
import { MATERIALS } from '@/data/materials';
import { ProductCard } from '@/components/catalog/ProductCard';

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
      <nav aria-label="Breadcrumb" className="mb-6 sm:mb-8 type-mono text-ash">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/products" className="hover:text-timber">
              Products
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-timber" aria-current="page">
            {category.name}
          </li>
        </ol>
      </nav>

      {/* Header */}
      <header className="max-w-3xl pb-10 border-b border-[var(--line-hairline)]">
        <h1 className="type-h2 text-timber mb-3">{category.name}</h1>
        <p className="type-body text-ash">{category.shortNote}</p>
      </header>

      {/* Simple Filter & Count Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-b border-[var(--line-hairline)]">
        <span className="type-mono text-ash">
          {visibleProducts.length} {visibleProducts.length === 1 ? 'design' : 'designs'}
        </span>

        <div className="flex flex-wrap items-center gap-3">
          {availableMaterials.length > 1 && (
            <label className="inline-flex items-center">
              <span className="sr-only">Filter by material</span>
              <select
                value={material}
                onChange={(e) => setMaterial(e.target.value)}
                className="min-h-[44px] border border-[var(--line-hairline)] bg-transparent px-3 text-[13px] font-medium text-timber focus:border-narra focus:outline-none cursor-pointer"
              >
                <option value="all" className="bg-limestone">
                  All Materials
                </option>
                {availableMaterials.map((m) => (
                  <option key={m.slug} value={m.slug} className="bg-limestone">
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
                className="min-h-[44px] border border-[var(--line-hairline)] bg-transparent px-3 text-[13px] font-medium text-timber focus:border-narra focus:outline-none cursor-pointer"
              >
                <option value="default" className="bg-limestone">
                  Sort: Default
                </option>
                <option value="az" className="bg-limestone">
                  Sort: A–Z
                </option>
              </select>
            </label>
          )}
        </div>
      </div>

      {/* Category Designs Grid */}
      <div className="pt-8 sm:pt-12 grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-10 sm:gap-x-7 sm:gap-y-14">
        {visibleProducts.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>

      <div className="mt-16 pt-8 border-t border-[var(--line-hairline)]">
        <Link
          href="/products"
          className="type-label inline-flex min-h-[44px] items-center gap-2 text-ash hover:text-timber transition-colors"
        >
          <span aria-hidden="true">←</span>
          <span>Back to all 16 categories</span>
        </Link>
      </div>
    </div>
  );
}

