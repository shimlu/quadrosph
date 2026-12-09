'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { MATERIALS } from '@/data/materials';

type GroupFilter = 'All' | 'Timber' | 'Upholstery' | 'Metal & Glass';

export function MaterialsClient() {
  const [group, setGroup] = useState<GroupFilter>('All');

  const filtered =
    group === 'All' ? MATERIALS : MATERIALS.filter((m) => m.group === group);

  return (
    <div className="mx-auto max-w-[1560px] px-4 sm:px-8 lg:px-12 pt-24 sm:pt-32 pb-28">
      <header className="max-w-3xl pb-10 border-b border-[var(--line-hairline)]">
        <p className="type-mono text-ash uppercase mb-3">Material Library</p>
        <h1 className="type-h2 text-timber mb-4">Wood, weave, and structural metal.</h1>
        <p className="type-body text-ash">
          Every material is chosen for how it ages in natural daylight—seasoned hardwoods rubbed in satin oil, breathable linen weaves, and matte steel bases.
        </p>
      </header>

      <div className="flex flex-wrap gap-2 py-6 border-b border-[var(--line-hairline)]">
        {(['All', 'Timber', 'Upholstery', 'Metal & Glass'] as GroupFilter[]).map((g) => (
          <button
            key={g}
            type="button"
            onClick={() => setGroup(g)}
            className={`min-h-[44px] px-4 type-label border transition-colors ${
              group === g
                ? 'bg-basalt text-chalk border-basalt'
                : 'border-[var(--line-hairline)] text-ash hover:text-timber'
            }`}
          >
            {g}
          </button>
        ))}
      </div>

      <div className="pt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {filtered.map((mat) => (
          <article key={mat.slug} className="border-b border-[var(--line-hairline)] pb-8 space-y-4">
            <div
              className="aspect-square w-full border border-[var(--line-hairline)] flex items-end p-5"
              style={{ backgroundColor: mat.swatchHex }}
            >
              <span className="type-mono bg-limestone/90 text-timber px-2.5 py-1">
                {mat.group.toUpperCase()}
              </span>
            </div>
            <div className="space-y-2">
              <h2 className="type-card text-timber">{mat.name}</h2>
              <p className="type-mono text-ash">Origin: {mat.origin}</p>
              <p className="text-sm text-timber/90 leading-relaxed">{mat.lightBehavior}</p>
              <p className="text-sm text-ash">
                <span className="type-mono text-timber">CARE: </span>
                {mat.care}
              </p>
            </div>
            <div className="pt-1">
              <Link
                href={`/products?material=${mat.slug}`}
                className="type-label inline-flex min-h-[44px] items-center text-narra hover:underline"
              >
                Pieces in {mat.name} →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

