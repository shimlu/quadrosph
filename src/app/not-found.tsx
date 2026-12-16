import React from 'react';
import { Diamond } from '@/components/ui/Diamond';
import { QuadrosMark } from '@/components/brand/QuadrosMark';
import { TransitionLink } from '@/components/motion/TransitionLink';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-[1560px] px-4 sm:px-8 lg:px-12 pt-32 pb-32 min-h-[75svh] flex flex-col justify-center items-start gap-8">
      <div className="h-28 w-28 sm:h-32 sm:w-32">
        <Diamond bevel className="h-full w-full">
          <div className="h-full w-full bg-black-q flex flex-col items-center justify-center gap-1">
            <QuadrosMark size={40} variant="mono-light" />
            <span className="font-display text-[10px] tracking-[0.2em] text-ash-q">404</span>
          </div>
        </Diamond>
      </div>

      <div className="space-y-3 max-w-xl">
        <p className="type-eyebrow text-grain">404 · Not Found</p>
        <h1 className="type-h2 text-ink">This piece hasn&apos;t been built yet.</h1>
        <p className="type-body text-ink-muted">
          The page or piece you looked for moved or doesn&apos;t exist. Head back home or browse
          what&apos;s in the workshop catalog.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-5">
        <TransitionLink
          href="/"
          className="btn-primary inline-flex min-h-[48px] items-center justify-center px-6 type-label"
        >
          Back to home
        </TransitionLink>
        <TransitionLink
          href="/products"
          className="link-editorial type-label inline-flex min-h-[44px] items-center gap-2 text-ink hover:text-grain"
        >
          <span>Browse furniture</span>
          <span className="link-arrow" aria-hidden="true">→</span>
        </TransitionLink>
      </div>
    </div>
  );
}
