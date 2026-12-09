import React, { Suspense } from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { PRODUCTS, getProductBySlug } from '@/data/products';
import { SPACES } from '@/data/spaces';
import { ProductDetailClient } from '@/components/catalog/ProductDetailClient';

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: 'Product Not Found' };

  return {
    title: product.name,
    description: product.story,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const relatedProducts = PRODUCTS.filter((p) => product.relatedProducts.includes(p.slug));
  const relatedSpaces = SPACES.filter((s) => product.relatedSpaces.includes(s.slug));

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    sku: product.sku,
    description: product.story,
    brand: {
      '@type': 'Brand',
      name: 'Meridian Woodworks',
    },
    material: product.materials.join(', '),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <Suspense
        fallback={
          <div className="mx-auto max-w-[1560px] px-4 sm:px-8 lg:px-12 pt-32 pb-24">
            <p className="type-mono text-ash">Loading piece…</p>
          </div>
        }
      >
        <ProductDetailClient
          product={product}
          relatedProducts={relatedProducts}
          relatedSpaces={relatedSpaces}
        />
      </Suspense>
    </>
  );
}

