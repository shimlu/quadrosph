import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { SPACES } from '@/data/spaces';
import { getAllProducts } from '@/lib/productStore';
import { PreviewImage } from '@/components/ui/PreviewImage';
import { OpenFrameDatum } from '@/components/ui/OpenFrameDatum';
import { TransitionLink } from '@/components/motion/TransitionLink';
import { ProductCard } from '@/components/catalog/ProductCard';
import { MessengerIcon } from '@/components/brand/SocialIcons';
import { getMessengerUrl } from '@/lib/messaging';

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
  if (!space) return { title: 'Project Not Found' };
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
      <nav aria-label="Breadcrumb" className="mb-8 type-mono text-ink-muted">
        <ol className="flex items-center gap-2">
          <li>
            <TransitionLink href="/spaces" className="hover:text-ink">
              Projects
            </TransitionLink>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-ink" aria-current="page">
            {space.title}
          </li>
        </ol>
      </nav>

      <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-[var(--q-line)]">
        <div className="lg:col-span-7 space-y-3">
          <p className="type-eyebrow text-grain">{space.scope}</p>
          <h1 className="type-h2 text-ink">{space.title}</h1>
        </div>
        <div className="lg:col-span-5 space-y-5">
          <p className="type-body text-ink-muted">{space.summary}</p>
          {(space.location || space.year || space.architectCredit) && (
            <dl className="grid grid-cols-2 gap-4 type-mono pt-2">
              {space.location && (
                <div>
                  <dt className="text-ink-muted">LOCATION</dt>
                  <dd className="text-ink mt-0.5">{space.location}</dd>
                </div>
              )}
              {space.architectCredit && (
                <div>
                  <dt className="text-ink-muted">CREDIT</dt>
                  <dd className="text-ink mt-0.5">{space.architectCredit}</dd>
                </div>
              )}
              {space.year && (
                <div>
                  <dt className="text-ink-muted">YEAR</dt>
                  <dd className="text-ink mt-0.5">{space.year}</dd>
                </div>
              )}
            </dl>
          )}
          <a
            href={getMessengerUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex min-h-[46px] items-center justify-center gap-2 px-5 type-label"
          >
            <MessengerIcon className="h-4 w-4" />
            <span>Inquire about a similar fit-out</span>
          </a>
        </div>
      </header>

      <div className="pt-12 space-y-10">
        {space.gallery.map((item, idx) => (
          <OpenFrameDatum
            key={idx}
            dimensionsLabel={`BUILD PLATE 0${idx + 1}`}
            finishLabel={space.scope.toUpperCase()}
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden border-[3px] border-black-q bg-mist-deep">
              <PreviewImage
                src={item.src}
                alt={item.caption}
                cropMode={item.cropMode}
                objectPosition={item.objectPosition}
                priority={idx === 0}
                sizes="100vw"
              />
            </div>
            <p className="mt-3 type-mono text-ink-muted">{item.caption}</p>
          </OpenFrameDatum>
        ))}
      </div>

      {pieces.length > 0 && (
        <section className="mt-24 pt-14 border-t border-[var(--q-line)]">
          <div className="flex items-baseline justify-between mb-8">
            <h2 className="type-h2 text-ink">Related pieces</h2>
            <TransitionLink href="/products" className="type-label text-ink-muted hover:text-ink">
              All furniture →
            </TransitionLink>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
            {pieces.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
