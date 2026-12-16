import React from 'react';
import type { Metadata } from 'next';
import { SPACES } from '@/data/spaces';
import { PreviewImage } from '@/components/ui/PreviewImage';
import { BevelHover } from '@/components/motion/BevelHover';
import { TransitionLink } from '@/components/motion/TransitionLink';
import { getMessengerUrl } from '@/lib/messaging';
import { MessengerIcon } from '@/components/brand/SocialIcons';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Completed storefront pivot doors, commercial lounge upholstery, and residential custom furniture builds by QUADROS.',
};

export default function SpacesPage() {
  return (
    <div className="mx-auto max-w-[1560px] px-4 sm:px-8 lg:px-12 pt-24 sm:pt-32 pb-28">
      <header className="max-w-3xl pb-12 border-b border-[var(--q-line)]">
        <p className="type-eyebrow text-grain mb-3">Projects &amp; Fit-Outs</p>
        <h1 className="type-h2 text-ink mb-4">Built in our shop. Installed on site.</h1>
        <p className="type-body text-ink-muted">
          Selected commercial fit-outs, storefront doors, lounge seating, and custom residential
          furniture fabricated by the Quadros team.
        </p>
      </header>

      <div className="pt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        {SPACES.map((space, idx) => {
          const isWide = idx % 2 === 0;
          return (
            <TransitionLink
              key={space.slug}
              href={`/spaces/${space.slug}`}
              className={`group block ${isWide ? 'lg:col-span-7' : 'lg:col-span-5'}`}
            >
              <BevelHover>
                <div
                  className={`relative w-full overflow-hidden bg-charcoal ${
                    isWide ? 'aspect-[16/10]' : 'aspect-[4/5]'
                  }`}
                >
                  <PreviewImage
                    src={space.heroImage}
                    alt={space.title}
                    cropMode={space.cropMode}
                    objectPosition={space.objectPosition}
                    sizes={
                      isWide
                        ? '(max-width: 1024px) 100vw, 58vw'
                        : '(max-width: 1024px) 100vw, 42vw'
                    }
                  />
                  <span className="absolute top-3 left-3 bg-black-q/85 text-paper px-2.5 py-1 type-eyebrow text-[9px] tracking-[0.2em]">
                    {space.scope}
                  </span>
                </div>
              </BevelHover>
              <div className="pt-4 flex items-baseline justify-between gap-4">
                <h2 className="type-card text-ink group-hover:text-grain transition-colors">
                  {space.title}
                </h2>
                <span className="type-mono text-ink-muted shrink-0">View build →</span>
              </div>
              <p className="mt-1.5 text-sm text-ink-muted line-clamp-2">{space.summary}</p>
            </TransitionLink>
          );
        })}
      </div>

      <div className="mt-20 border-[3px] border-black-q bg-paper p-7 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <p className="type-eyebrow text-grain">Have an upcoming fit-out?</p>
          <h2 className="type-card text-xl text-ink">
            Send your floor plan or peg for a free estimate.
          </h2>
        </div>
        <a
          href={getMessengerUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary inline-flex min-h-[48px] items-center justify-center gap-2 px-6 type-label shrink-0"
        >
          <MessengerIcon className="h-4 w-4" />
          <span>DM on Messenger</span>
        </a>
      </div>
    </div>
  );
}
