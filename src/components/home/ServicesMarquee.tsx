'use client';

import React from 'react';
import { SERVICES } from '@/data/brand';
import { Marquee } from '@/components/motion/Marquee';

export function ServicesMarquee() {
  return (
    <section
      aria-label="Quadros services overview"
      data-theme="dark"
      className="relative z-10 bg-black-q text-paper q-section-cut-both py-9 sm:py-11"
    >
      <Marquee baseVelocity={-2.8}>
        {SERVICES.map((service) => (
          <div key={service.slug} className="inline-flex items-center">
            <span className="font-display text-xs sm:text-sm uppercase tracking-[0.24em] text-paper px-5 sm:px-8 whitespace-nowrap">
              {service.title}
            </span>
            <span className="text-ash-q text-xs select-none" aria-hidden="true">
              ◆
            </span>
          </div>
        ))}
      </Marquee>
    </section>
  );
}
