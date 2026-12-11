import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { DESIGNERS } from '@/data/designers';
import { getAllProducts } from '@/lib/productStore';
import { PreviewImage } from '@/components/ui/PreviewImage';
import { ProductCard } from '@/components/catalog/ProductCard';

export const dynamic = 'force-dynamic';

export function generateStaticParams() {
  return DESIGNERS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const designer = DESIGNERS.find((d) => d.slug === slug);
  if (!designer) return { title: 'Maker Not Found' };
  return { title: designer.name, description: designer.bio };
}

export default async function DesignerDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const designer = DESIGNERS.find((d) => d.slug === slug);
  if (!designer) notFound();

  const works = (await getAllProducts()).filter((p) => designer.productSlugs.includes(p.slug));

  return (
    <div className="mx-auto max-w-[1560px] px-4 sm:px-8 lg:px-12 pt-24 sm:pt-32 pb-28">
      <nav aria-label="Breadcrumb" className="mb-8 type-mono text-ash">
        <ol className="flex items-center gap-2">
          <li>
            <Link href="/designers" className="hover:text-timber">
              Workshop & Makers
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-timber" aria-current="page">
            {designer.name}
          </li>
        </ol>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16 border-b border-[var(--line-hairline)] items-center">
        <div className="lg:col-span-6 relative aspect-[16/10] w-full overflow-hidden bg-limestone-soft">
          <PreviewImage
            src={designer.portrait}
            alt={designer.name}
            cropMode={designer.cropMode}
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
        <div className="lg:col-span-6 space-y-4">
          <p className="type-mono text-ash uppercase">{designer.location}</p>
          <h1 className="type-h2 text-timber">{designer.name}</h1>
          <p className="type-mono text-narra">{designer.role}</p>
          <p className="type-body text-ash pt-2">{designer.bio}</p>
        </div>
      </div>

      {works.length > 0 && (
        <section className="pt-14">
          <h2 className="type-h2 text-timber mb-8">Crafted pieces</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
            {works.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

