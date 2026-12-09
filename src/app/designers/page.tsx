import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { DESIGNERS } from '@/data/designers';
import { PreviewImage } from '@/components/ui/PreviewImage';

export const metadata: Metadata = {
  title: 'Workshop & Makers',
  description:
    'The joinery team and collaborating architects behind the studio.',
};

export default function DesignersPage() {
  return (
    <div className="mx-auto max-w-[1560px] px-4 sm:px-8 lg:px-12 pt-24 sm:pt-32 pb-28">
      <header className="max-w-3xl pb-12 border-b border-[var(--line-hairline)]">
        <p className="type-mono text-ash uppercase mb-3">Makers & Collaborators</p>
        <h1 className="type-h2 text-timber mb-4">Joined by hand.</h1>
        <p className="type-body text-ash">
          Every piece originates in our joinery workshop alongside partner architects and interior designers.
        </p>
      </header>

      <div className="pt-12 grid grid-cols-1 md:grid-cols-2 gap-10">
        {DESIGNERS.map((d) => (
          <Link key={d.slug} href={`/designers/${d.slug}`} className="group block">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-limestone-soft mb-4">
              <PreviewImage
                src={d.portrait}
                alt={d.name}
                cropMode={d.cropMode}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <h2 className="type-card text-timber group-hover:text-narra transition-colors">
              {d.name}
            </h2>
            <p className="type-mono text-ash mt-1">
              {d.role} · {d.location}
            </p>
            <p className="mt-3 type-body text-ash text-sm">{d.bio}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

