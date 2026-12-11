import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { SPACES } from '@/data/spaces';
import { getAllProducts } from '@/lib/productStore';
import { PreviewImage } from '@/components/ui/PreviewImage';
import { OpenFrameDatum } from '@/components/ui/OpenFrameDatum';
import { ProductCard } from '@/components/catalog/ProductCard';

export const dynamic = 'force-dynamic';

export function generateStaticParams() {
  return SPACES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const space = SPACES.find((s) => s.slug === slug);
  if (!space) return { title: 'Space Not Found' };
  return { title: space.title, description: space.summary };
}

export default async function SpaceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const space = SPACES.find((s) => s.slug === slug);
  if (!space) notFound();

  const pieces = (await getAllProducts()).filter((p) => space.productSlugs.includes(p.slug));

  return (
    <div className="mx-auto max-w-[1560px] px-4 sm:px-8 lg:px-12 pt-24 sm:pt-32 pb-28">
      <nav aria-label="Breadcrumb" className="mb-8 type-mono text-ash">
        <ol className="flex items-center gap-2">
          <li>
            <Link href="/spaces" className="hover:text-timber">
              Spaces
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-timber" aria-current="page">
            {space.title}
          </li>
        </ol>
      </nav>

      <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-[var(--line-hairline)]">
        <div className="lg:col-span-7 space-y-3">
          <p className="type-mono text-ash uppercase">{space.location}</p>
          <h1 className="type-h2 text-timber">{space.title}</h1>
        </div>
        <div className="lg:col-span-5 space-y-4">
          <p className="type-body text-ash">{space.summary}</p>
          <dl className="grid grid-cols-2 gap-4 type-mono pt-2">
            <div>
              <dt className="text-ash">CREDIT</dt>
              <dd className="text-timber mt-0.5">{space.architectCredit}</dd>
            </div>
            <div>
              <dt className="text-ash">YEAR</dt>
              <dd className="text-timber mt-0.5">{space.year}</dd>
            </div>
          </dl>
        </div>
      </header>

      <div className="pt-12 space-y-10">
        {space.gallery.map((item, idx) => (
          <OpenFrameDatum
            key={idx}
            dimensionsLabel={`PLATE 0${idx + 1}`}
            finishLabel={space.location.toUpperCase()}
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-limestone-soft">
              <PreviewImage
                src={item.src}
                alt={item.caption}
                cropMode={item.cropMode}
                priority={idx === 0}
                sizes="100vw"
              />
            </div>
            <p className="mt-3 type-mono text-ash">{item.caption}</p>
          </OpenFrameDatum>
        ))}
      </div>

      {pieces.length > 0 && (
        <section className="mt-24 pt-14 border-t border-[var(--line-hairline)]">
          <div className="flex items-baseline justify-between mb-8">
            <h2 className="type-h2 text-timber">Pieces in this space</h2>
            <Link href="/products" className="type-label text-ash hover:text-timber">
              All products →
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
            {pieces.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

