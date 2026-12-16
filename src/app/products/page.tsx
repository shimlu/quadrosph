import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { CATEGORIES } from '@/data/categories';
import { getAllProducts } from '@/lib/productStore';
import { CatalogExplorerClient } from '@/components/catalog/CatalogExplorerClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Furniture & Joinery',
  description:
    'Browse made-to-order solid-wood dining sets, live-edge tables, bed frames, upholstery, panel doors, and modular cabinets.',
  alternates: {
    canonical: '/products',
  },
};

export default async function ProductsPage() {
  const allProducts = await getAllProducts();

  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1560px] px-4 sm:px-8 lg:px-12 pt-32 pb-24">
          <p className="type-mono text-ink-muted">Loading QUADROS catalog…</p>
        </div>
      }
    >
      <CatalogExplorerClient categories={CATEGORIES} products={allProducts} />
    </Suspense>
  );
}
