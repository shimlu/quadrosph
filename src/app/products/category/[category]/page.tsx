import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { CATEGORIES } from '@/data/categories';
import { getAllProducts } from '@/lib/productStore';
import { CategoryProductsClient } from '@/components/catalog/CategoryProductsClient';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const cat = CATEGORIES.find((c) => c.slug === category);
  if (!cat) return { title: 'Category Not Found' };

  return {
    title: `${cat.name} — Furniture`,
    description: cat.shortNote,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const cat = CATEGORIES.find((c) => c.slug === category);
  if (!cat) notFound();

  const allProducts = await getAllProducts();
  const products = allProducts.filter((p) => p.category === cat.slug);

  return <CategoryProductsClient category={cat} products={products} />;
}
