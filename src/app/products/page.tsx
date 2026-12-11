import React from 'react';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import type { Metadata } from 'next';
import { CATEGORIES } from '@/data/categories';
import { getAllProducts } from '@/lib/productStore';
import { PreviewImage } from '@/components/ui/PreviewImage';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Products — 16 Furniture & Joinery Categories',
  description:
    'Browse all 16 solid hardwood furniture and custom cabinetry categories.',
  alternates: {
    canonical: '/products',
  },
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const sp = await searchParams;
  if (sp.category && CATEGORIES.some((c) => c.slug === sp.category)) {
    redirect(`/products/category/${sp.category}`);
  }

  const allProducts = await getAllProducts();

  return (
    <div className="mx-auto max-w-[1560px] px-4 sm:px-8 lg:px-12 pt-24 sm:pt-32 pb-28 sm:pb-32">
      <header className="max-w-3xl pb-10 sm:pb-12 border-b border-[var(--line-hairline)]">
        <p className="type-mono text-ash uppercase mb-3">Products</p>
        <h1 className="type-h2 text-timber mb-4">Product Categories</h1>
        <p className="type-body text-ash">
          Choose a category to view available solid-wood designs.
        </p>
      </header>

      <div className="pt-10 sm:pt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-7 sm:gap-y-14">
        {CATEGORIES.map((cat) => {
          const count = allProducts.filter((p) => p.category === cat.slug).length;
          return (
            <Link
              key={cat.slug}
              href={`/products/category/${cat.slug}`}
              className="group block active:scale-[0.99] transition-transform duration-200 focus-visible:outline-2 focus-visible:outline-narra focus-visible:outline-offset-4"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-limestone-soft mb-3.5">
                <div className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]">
                  <PreviewImage
                    src={cat.previewImage}
                    alt={cat.name}
                    cropMode={cat.cropMode}
                    sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  />
                </div>
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="type-card text-timber group-hover:text-narra transition-colors">
                  {cat.name}
                </h2>
                <span className="link-arrow type-mono text-ash group-hover:text-narra" aria-hidden="true">
                  →
                </span>
              </div>
              <p className="mt-1 type-mono text-ash">
                {count} {count === 1 ? 'design' : 'designs'}
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
