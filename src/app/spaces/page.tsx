import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { SPACES } from '@/data/spaces';
import { PreviewImage } from '@/components/ui/PreviewImage';

export const metadata: Metadata = {
  title: 'Spaces',
  description:
    'Completed residences and interiors furnished with solid hardwood tables, seating, doors, and built-in cabinetry.',
};

export default function SpacesPage() {
  return (
    <div className="mx-auto max-w-[1560px] px-4 sm:px-8 lg:px-12 pt-24 sm:pt-32 pb-28">
      <header className="max-w-3xl pb-12 border-b border-[var(--line-hairline)]">
        <p className="type-mono text-ash uppercase mb-3">Spaces</p>
        <h1 className="type-h2 text-timber mb-4">Rooms anchored in solid timber.</h1>
        <p className="type-body text-ash">
          Completed residences and interiors furnished with solid wood tables, seating, doors, and built-in cabinetry.
        </p>
      </header>

      <div className="pt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        {SPACES.map((space, idx) => {
          const isWide = idx % 2 === 0;
          return (
            <Link
              key={space.slug}
              href={`/spaces/${space.slug}`}
              className={`group block ${isWide ? 'lg:col-span-7' : 'lg:col-span-5'}`}
            >
              <div
                className={`relative w-full overflow-hidden bg-limestone-soft mb-4 ${
                  isWide ? 'aspect-[16/10]' : 'aspect-[4/5]'
                }`}
              >
                <PreviewImage
                  src={space.heroImage}
                  alt={space.title}
                  cropMode={space.cropMode}
                  sizes={isWide ? '(max-width: 1024px) 100vw, 58vw' : '(max-width: 1024px) 100vw, 42vw'}
                />
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="type-card text-timber group-hover:text-narra transition-colors">
                  {space.title}
                </h2>
                <span className="type-mono text-ash">{space.location}</span>
              </div>
              <p className="mt-1.5 text-sm text-ash line-clamp-2">{space.summary}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
